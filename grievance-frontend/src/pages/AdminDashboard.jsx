import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { apiRequest } from "../api/api";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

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
      <h2 className="admin-title" >{t('adminDashboard.title')}</h2>

      {loading ? (
        <div className="admin-empty">{t('common.loading')}</div>
      ) : complaints.length === 0 ? (
        <div className="admin-empty">{t('adminDashboard.noComplaints')}</div>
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
                  {t('adminDashboard.by')} <strong>{c.student?.name || "Unknown"}</strong> (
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
                  {t('common.category')}: <strong>{c.category}</strong>
                </span>
                <span>
                  {t('common.priority')}:{" "}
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
                    {t('adminDashboard.resolveBtn')}
                  </Button>
                )}

                {c.status !== "Pending" && (
                  <Button
                    onClick={() => updateStatus(c._id, "Pending")}
                    variant="danger"
                  >
                    {t('adminDashboard.reopenBtn')}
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
