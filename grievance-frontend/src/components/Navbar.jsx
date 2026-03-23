import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "./ui/Button";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* LEFT SIDE - LOGO */}
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">
          {t('navbar.brand')}
        </Link>
      </div>

      {/* RIGHT SIDE - LINKS */}
      <div className="navbar-nav">
        {/* NOT LOGGED IN */}
        {!user && (
          <>
            <LanguageSwitcher />
            <Link to="/login">
              <Button variant="secondary">{t('navbar.login')}</Button>
            </Link>
            <Link to="/register">
              <Button>{t('navbar.register')}</Button>
            </Link>
          </>
        )}

        {/* STUDENT NAV */}
        {user && user.role === "student" && (
          <>
            <LanguageSwitcher />
            <Link to="/student" className="nav-link">{t('navbar.myComplaints')}</Link>
            <Link to="/new">
              <Button variant="primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>{t('navbar.new')}</Button>
            </Link>
            <div className="badge-role badge-student">{user.name}</div>
            <Button onClick={handleLogout} variant="danger" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              {t('navbar.logout')}
            </Button>
          </>
        )}

        {/* ADMIN NAV */}
        {user && user.role === "admin" && (
          <>
            <LanguageSwitcher />
            <Link to="/admin" className="nav-link">{t('navbar.dashboard')}</Link>
            <div className="badge-role badge-admin">{t('navbar.admin')}</div>
            <Button onClick={handleLogout} variant="danger" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              {t('navbar.logout')}
            </Button>
          </>
        )}
      </div>
    </nav>
  );
}
