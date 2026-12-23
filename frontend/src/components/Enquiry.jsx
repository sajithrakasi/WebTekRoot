
import { useState } from "react";

function Enquiry() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/enquiries",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setResult(data.message);

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: ""
      });

    } catch (error) {
      setResult(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="enquiry-section" id="contact">
      <span className="tag">GET IN TOUCH</span>

      <h2>Tell Us About Your Project</h2>

      <p>Let's create something amazing together.</p>

      <form className="enquiry-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
        >
          <option value="">Select a Service</option>
          <option value="Business Website">Business Website</option>
          <option value="Portfolio Website">Portfolio Website</option>
          <option value="E-commerce Website">E-commerce Website</option>
          <option value="Custom Software">Custom Software</option>
        </select>

        <textarea
          name="message"
          placeholder="Describe Your Project"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Enquiry →"}
        </button>

        {result && <p role="status">{result}</p>}

      </form>
    </section>
  );
}

export default Enquiry;
