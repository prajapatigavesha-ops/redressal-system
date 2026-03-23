import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function Home() {
  const { user } = useAuth();
  const { t } = useTranslation();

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
          {t('home.hero.title')}
        </h1>

        <p
          style={{

            fontSize: "1.1rem",
            maxWidth: "750px",
            margin: "0 auto",
          }}
        >
          {t('home.hero.subtitle')}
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
          <p>{t('home.stats.onlineSubmission')}</p>
        </Card>

        <Card className="stat-card">
          <h2>24×7</h2>
          <p>{t('home.stats.grievanceAccess')}</p>
        </Card>

        <Card className="stat-card">
          <h2>Trackable</h2>
          <p>{t('home.stats.complaintStatus')}</p>
        </Card>

        <Card className="stat-card">
          <h2>Secure</h2>
          <p>{t('home.stats.roleBasedAccess')}</p>
        </Card>
      </section>

      {/* ================= DASHBOARD ================= */}
      {user && (
        <section>
          <h2 style={{ marginBottom: "1.5rem" }}>{t('home.dashboardPreview.title')}</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {/* PROFILE CARD */}
            <Card style={{ padding: "1.75rem" }}>
              <h3>{t('home.dashboardPreview.yourProfile')}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                {t('home.dashboardPreview.loggedInAs')} <strong>{user?.name || t('common.guest')}</strong>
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
                  <h3>{t('home.dashboardPreview.student.myGrievancesTitle')}</h3>
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.95rem",
                      marginBottom: "1rem",
                    }}
                  >
                    {t('home.dashboardPreview.student.myGrievancesDesc')}
                  </p>
                  <Link to="/student">
                    <Button style={{ width: "100%" }}>{t('home.dashboardPreview.student.viewBtn')}</Button>
                  </Link>
                </Card>

                <Card style={{ padding: "1.75rem" }}>
                  <h3>{t('home.dashboardPreview.student.submitTitle')}</h3>
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.95rem",
                      marginBottom: "1rem",
                    }}
                  >
                    {t('home.dashboardPreview.student.submitDesc')}
                  </p>
                  <Link to="/new">
                    <Button variant="primary" style={{ width: "100%" }}>
                      {t('home.dashboardPreview.student.registerBtn')}
                    </Button>
                  </Link>
                </Card>
              </>
            )}

            {/* ADMIN VIEW */}
            {user.role === "admin" && (
              <Card style={{ padding: "1.75rem" }}>
                <h3>{t('home.dashboardPreview.admin.panelTitle')}</h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.95rem",
                    marginBottom: "1rem",
                  }}
                >
                  {t('home.dashboardPreview.admin.panelDesc')}
                </p>
                <Link to="/admin">
                  <Button variant="danger" style={{ width: "100%" }}>
                    {t('home.dashboardPreview.admin.dashboardBtn')}
                  </Button>
                </Link>
              </Card>
            )}
          </div>
        </section>
      )}

      {/* ================= HOW IT WORKS ================= */}
      <section style={{ marginTop: "4.5rem" }}>
        <h2 style={{ textAlign: "center", marginBottom: "2rem", }}>
          {t('home.howItWorks.title')}
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          <Card style={{ padding: "1.5rem" }}>
            <h4>{t('home.howItWorks.step1.title')}</h4>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              {t('home.howItWorks.step1.desc')}
            </p>
          </Card>

          <Card style={{ padding: "1.5rem" }}>
            <h4>{t('home.howItWorks.step2.title')}</h4>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              {t('home.howItWorks.step2.desc')}
            </p>
          </Card>

          <Card style={{ padding: "1.5rem" }}>
            <h4>{t('home.howItWorks.step3.title')}</h4>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              {t('home.howItWorks.step3.desc')}
            </p>
          </Card>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      
    </div>
  );
}
