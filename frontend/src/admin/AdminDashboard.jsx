
import { useEffect, useState } from "react";

function AdminDashboard({ token, onLogout }) {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnquiries = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/enquiries",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load enquiries");
      }

      setEnquiries(data);
    } catch (err) {
      setError(err.message);
      if (err.message.includes("Invalid or expired token")) {
        onLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/enquiries/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setEnquiries((previous) =>
        previous.map((item) =>
          item._id === id ? { ...item, status } : item
        )
      );
    } catch (err) {
      alert(err.message || "Unable to update status");
    }
  };

  const deleteEnquiry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/enquiries/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setEnquiries((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (err) {
      alert(err.message || "Unable to delete enquiry");
    }
  };

  const newCount = enquiries.filter((item) => item.status === "New").length;
  const contactedCount = enquiries.filter(
    (item) => item.status === "Contacted"
  ).length;
  const completedCount = enquiries.filter(
    (item) => item.status === "Completed"
  ).length;

  if (loading) return <p className="admin-loading">Loading enquiries...</p>;

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div>
          <h1>WebTekRoot Admin</h1>
          <p> management</p>
        </div>
        <button onClick={onLogout}>Logout</button>
      </header>

      <main className="admin-content">
        <h2>Dashboard Overview</h2>

        <div className="admin-stats">
          <div className="admin-stat">
            <span>Total Enquiries</span>
            <strong>{enquiries.length}</strong>
          </div>
          <div className="admin-stat">
            <span>New</span>
            <strong>{newCount}</strong>
          </div>
          <div className="admin-stat">
            <span>Contacted</span>
            <strong>{contactedCount}</strong>
          </div>
          <div className="admin-stat">
            <span>Completed</span>
            <strong>{completedCount}</strong>
          </div>
        </div>

        <section className="admin-table-section">
          <h2>Customer Enquiries</h2>

          {error && <p className="admin-error">{error}</p>}

          {enquiries.length === 0 ? (
            <p>No enquiries found.</p>
          ) : (
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Service</th>
                    <th>Message</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {enquiries.map((item) => (
                    <tr key={item._id}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.service}</td>
                      <td>{item.message}</td>
                      <td>
                        {item.createdAt
                          ? new Date(item.createdAt).toLocaleDateString()
                          : "-"}
                      </td>
                      <td>
                        <select
                          value={item.status}
                          onChange={(e) =>
                            updateStatus(item._id, e.target.value)
                          }
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="admin-delete"
                          onClick={() => deleteEnquiry(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
