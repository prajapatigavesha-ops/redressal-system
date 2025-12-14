import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="page-container container">
      {/* ================= HERO ================= */}
      <section
        style={{
          textAlign: "center",
          marginBottom: "4rem",
          marginTop: "2.5rem",
        }}
      >
        <h1
          style={{
            fontSize: "2.8rem",
            fontWeight: 800,
            marginBottom: "1rem",
            
          }}
        >
          Grievance Redressal Portal
        </h1>

        <p
          style={{
            
            fontSize: "1.1rem",
            maxWidth: "750px",
            margin: "0 auto",
          }}
        >
          A transparent and accountable system for users to raise grievances and
          for authorities to resolve them efficiently — inspired by national
          grievance redressal frameworks.
        </p>
      </section>

      {/* ================= QUICK STATS (STATIC) ================= */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1.5rem",
          marginBottom: "3.5rem",
        }}
      >
        <Card className="stat-card">
          <h2>100%</h2>
          <p>Online Submission</p>
        </Card>

        <Card className="stat-card">
          <h2>24×7</h2>
          <p>Grievance Access</p>
        </Card>

        <Card className="stat-card">
          <h2>Trackable</h2>
          <p>Complaint Status</p>
        </Card>

        <Card className="stat-card">
          <h2>Secure</h2>
          <p>Role-Based Access</p>
        </Card>
      </section>

      {/* ================= DASHBOARD ================= */}
      <section>
        <h2 style={{ marginBottom: "1.5rem",  }}>Dashboard</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.75rem",
          }}
        >
          {/* PROFILE CARD */}
          <Card style={{ padding: "1.75rem" }}>
            <h3>Your Profile</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Logged in as <strong>{user.name}</strong>
            </p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Role:{" "}
              <span
                style={{
                  fontWeight: 700,
                  color:
                    user.role === "admin" ? "var(--danger)" : "var(--primary)",
                }}
              >
                {user.role.toUpperCase()}
              </span>
            </p>
          </Card>

          {/* STUDENT VIEW */}
          {user.role === "student" && (
            <>
              <Card style={{ padding: "1.75rem" }}>
                <h3>My Grievances</h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.95rem",
                    marginBottom: "1rem",
                  }}
                >
                  View all grievances submitted by you along with their current
                  status and resolution updates.
                </p>
                <Link to="/student">
                  <Button style={{ width: "100%" }}>View My Complaints</Button>
                </Link>
              </Card>

              <Card style={{ padding: "1.75rem" }}>
                <h3>Submit New Grievance</h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.95rem",
                    marginBottom: "1rem",
                  }}
                >
                  Submit issues related to academics, hostel, facilities,
                  examinations, or administration.
                </p>
                <Link to="/new">
                  <Button variant="primary" style={{ width: "100%" }}>
                    Register Complaint
                  </Button>
                </Link>
              </Card>
            </>
          )}

          {/* ADMIN VIEW */}
          {user.role === "admin" && (
            <Card style={{ padding: "1.75rem" }}>
              <h3>Administration Panel</h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.95rem",
                  marginBottom: "1rem",
                }}
              >
                Monitor all submitted grievances, assign priorities, and update
                resolution status for transparency and accountability.
              </p>
              <Link to="/admin">
                <Button variant="danger" style={{ width: "100%" }}>
                  Go to Admin Dashboard
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section style={{ marginTop: "4.5rem" }}>
        <h2 style={{ textAlign: "center", marginBottom: "2rem",  }}>
          How the Grievance System Works
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          <Card style={{ padding: "1.5rem" }}>
            <h4>1. Submit Grievance</h4>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Students submit grievances through an online form with complete
              details and category selection.
            </p>
          </Card>

          <Card style={{ padding: "1.5rem" }}>
            <h4>2. Review by Authority</h4>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Administrators review complaints and take appropriate action based
              on priority.
            </p>
          </Card>

          <Card style={{ padding: "1.5rem" }}>
            <h4>3. Status Tracking</h4>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              Students can track grievance status in real time until resolution.
            </p>
          </Card>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer
        style={{
          marginTop: "5rem",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "var(--text-muted)",
        }}
      >
        © {new Date().getFullYear()} College Grievance Redressal System
        <br />
        Inspired by Government of India grievance portals
      </footer>
    </div>
  );
}
