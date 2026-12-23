
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { MongoClient, ObjectId } = require("mongodb");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;

const client = new MongoClient(process.env.MONGODB_URI);

let enquiries;

function authenticateAdmin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const token = authHeader.split(" ")[1];

  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// Public home route
app.get("/", (req, res) => {
  res.send("Web Agency API is running");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ message: "API is working" });
});

// Customer enquiry submission
app.post("/api/enquiries", async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;

    if (!name || !email || !phone || !service || !message) {
      return res.status(400).json({
        message: "Please fill in all required fields"
      });
    }

    const enquiry = {
      name,
      email,
      phone,
      service,
      message,
      status: "New",
      createdAt: new Date()
    };

    await enquiries.insertOne(enquiry);

    res.status(201).json({
      message: "Your enquiry was submitted successfully"
    });
  } catch (error) {
    console.error("Enquiry error:", error);
    res.status(500).json({ message: "Unable to submit enquiry" });
  }
});

// Admin login
app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const validEmail =
      email.trim().toLowerCase() ===
      process.env.ADMIN_EMAIL.trim().toLowerCase();

    const validPassword = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH
    );

    if (!validEmail || !validPassword) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "Login successful",
      token
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed" });
  }
});

// Get all enquiries (admin only)
app.get("/api/admin/enquiries", authenticateAdmin, async (req, res) => {
  try {
    const data = await enquiries
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to fetch enquiries" });
  }
});

// Update enquiry status (admin only)
app.patch("/api/admin/enquiries/:id", authenticateAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["New", "Contacted", "Completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid enquiry ID" });
    }

    const result = await enquiries.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { status } }
    );

    if (!result.matchedCount) {
      return res.status(404).json({ message: "Enquiry not found" });
    }

    res.json({ message: "Status updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to update status" });
  }
});

// Delete enquiry (admin only)
app.delete("/api/admin/enquiries/:id", authenticateAdmin, async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid enquiry ID" });
    }

    const result = await enquiries.deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (!result.deletedCount) {
      return res.status(404).json({ message: "Enquiry not found" });
    }

    res.json({ message: "Enquiry deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to delete enquiry" });
  }
});

// Connect to MongoDB and start server
async function startServer() {
  try {
    await client.connect();

    const db = client.db(process.env.DB_NAME || "TechnologyStack");
    enquiries = db.collection("enquiries");

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup error:", error);
    process.exit(1);
  }
}

startServer();
