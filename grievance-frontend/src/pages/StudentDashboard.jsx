import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const data = await apiRequest("/complaints/my");
        setComplaints(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch complaints");
        setComplaints([]);
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  return (
    <div className="page-container container">
      {/* HEADER (same spacing as Admin) */}
      <div className="dashboard-header spaced">
  <h2 className="dashboard-title" >My Complaints</h2>

  <Link to="/new">
    <Button>+ New Complaint</Button>
  </Link>
</div>


      {loading ? (
        <div className="center-muted">Loading...</div>
      ) : complaints.length === 0 ? (
        <Card className="empty-card">
          <h3>No complaints found</h3>
          <p>You haven’t submitted any grievances yet.</p>
          <Link to="/new">
            <Button variant="secondary">Submit your first complaint</Button>
          </Link>
        </Card>
      ) : (
        <div className="complaints-grid">
          {complaints.map((c) => (
            <Card key={c._id} className="complaint-card">
              {/* STATUS + DATE (same as admin) */}
              <div className="complaint-top">
                <span
                  className={`status-badge ${
                    c.status === "Resolved"
                      ? "status-resolved"
                      : "status-pending"
                  }`}
                >
                  {c.status}
                </span>
                <span className="complaint-date">
                  {new Date(c.createdAt).toLocaleDateString()}
                </span>
              </div>

              {/* TITLE */}
              <h3 className="complaint-title">{c.title}</h3>

              {/* DESCRIPTION */}
              <p className="complaint-desc">{c.description}</p>

              {/* META INFO */}
              <div className="complaint-meta">
                <div>
                  Category: <span>{c.category}</span>
                </div>
                <div>
                  Priority:{" "}
                  <span
                    className={
                      c.priority === "High" ? "priority-high" : ""
                    }
                  >
                    {c.priority || "Normal"}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
