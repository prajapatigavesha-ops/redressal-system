import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try {
      const data = await apiRequest("/complaints");
      setComplaints(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Failed to fetch complaints");
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await apiRequest(`/complaints/${id}`, "PUT", { status });
      fetchComplaints();
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  return (
    <div className="admin-page">
      <h2 className="admin-title" >Admin Dashboard</h2>

      {loading ? (
        <div className="admin-empty">Loading...</div>
      ) : complaints.length === 0 ? (
        <div className="admin-empty">No complaints found.</div>
      ) : (
        <div className="admin-grid">
          {complaints.map((c) => (
            <Card key={c._id} className="admin-card">
              {/* HEADER */}
              <div className="admin-card-header">
                <span className={`status-pill ${c.status.toLowerCase()}`}>
                  {c.status}
                </span>
                <span className="admin-date">
                  {new Date(c.createdAt).toLocaleDateString()}
                </span>
              </div>

              {/* TITLE */}
              <div className="admin-card-title">
                <h3>{c.title}</h3>
                <p>
                  By <strong>{c.student?.name || "Unknown"}</strong> (
                  {c.student?.department || "N/A"})
                </p>
              </div>

              {/* DESCRIPTION */}
              <div className="admin-card-desc">
                {c.description}
              </div>

              {/* META */}
              <div className="admin-meta">
                <span>
                  Category: <strong>{c.category}</strong>
                </span>
                <span>
                  Priority:{" "}
                  <strong
                    className={
                      c.priority === "High" ? "text-danger" : ""
                    }
                  >
                    {c.priority || "Normal"}
                  </strong>
                </span>
              </div>

              {/* ACTIONS */}
              <div className="admin-actions">
                {c.status !== "Resolved" && (
                  <Button
                    onClick={() => updateStatus(c._id, "Resolved")}
                    variant="primary"
                    className="btn-success"
                  >
                    Resolve
                  </Button>
                )}

                {c.status !== "Pending" && (
                  <Button
                    onClick={() => updateStatus(c._id, "Pending")}
                    variant="danger"
                  >
                    Reopen
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
