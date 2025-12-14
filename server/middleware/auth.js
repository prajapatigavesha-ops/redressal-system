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
    <div className="page-container container">
      <h2
        className="text-gradient"
        style={{
          fontSize: "2rem",
          marginBottom: "2rem",
          fontWeight: 700
        }}
      >
        Admin Dashboard
      </h2>

      {loading ? (
        <div style={{ textAlign: "center", color: "var(--text-muted)" }}>
          Loading complaints...
        </div>
      ) : complaints.length === 0 ? (
        <div style={{ textAlign: "center", color: "var(--text-muted)" }}>
          No complaints found.
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "1.75rem",
            width: "100%"
          }}
        >
          {complaints.map((c) => (
            <Card
              key={c._id}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "1.25rem",
                gap: "1rem"
              }}
            >
              {/* HEADER */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.3px",
                    backgroundColor:
                      c.status === "Resolved"
                        ? "rgba(16, 185, 129, 0.15)"
                        : "rgba(245, 158, 11, 0.15)",
                    color:
                      c.status === "Resolved"
                        ? "var(--success)"
                        : "#fbbf24"
                  }}
                >
                  {c.status}
                </span>

                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-muted)"
                  }}
                >
                  {new Date(c.createdAt).toLocaleDateString()}
                </span>
              </div>

              {/* TITLE & STUDENT INFO */}
              <div>
                <h3
                  style={{
                    margin: "0 0 4px 0",
                    fontSize: "1.2rem",
                    fontWeight: 600
                  }}
                >
                  {c.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.85rem",
                    color: "var(--text-muted)"
                  }}
                >
                  By{" "}
                  <span style={{ color: "var(--text-main)", fontWeight: 500 }}>
                    {c.user?.name || "Unknown"}
                  </span>{" "}
                  • {c.user?.department || "N/A"}
                </p>
              </div>

              {/* DESCRIPTION */}
              <div
                style={{
                  background: "rgba(0,0,0,0.18)",
                  padding: "0.9rem",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                  lineHeight: "1.6",
                  color: "var(--text-main)"
                }}
              >
                {c.description}
              </div>

              {/* META INFO */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.85rem",
                  color: "var(--text-muted)"
                }}
              >
                <div>
                  Category:{" "}
                  <span style={{ color: "var(--text-main)" }}>
                    {c.category}
                  </span>
                </div>
                <div>
                  Priority:{" "}
                  <span
                    style={{
                      color:
                        c.priority === "High"
                          ? "var(--danger)"
                          : "var(--text-main)",
                      fontWeight: 600
                    }}
                  >
                    {c.priority || "Normal"}
                  </span>
                </div>
              </div>

              {/* FOOTER ACTIONS */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "0.6rem",
                  marginTop: "auto",
                  paddingTop: "1rem",
                  borderTop: "1px solid var(--border-light)"
                }}
              >
                {c.status !== "Resolved" && (
                  <Button
                    onClick={() => updateStatus(c._id, "Resolved")}
                    variant="primary"
                    style={{
                      background: "var(--success)",
                      fontSize: "0.8rem",
                      padding: "6px 14px"
                    }}
                  >
                    Resolve
                  </Button>
                )}

                {c.status !== "Pending" && (
                  <Button
                    onClick={() => updateStatus(c._id, "Pending")}
                    variant="danger"
                    style={{
                      fontSize: "0.8rem",
                      padding: "6px 14px"
                    }}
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
