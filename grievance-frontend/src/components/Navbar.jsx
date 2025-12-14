import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "./ui/Button";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* LEFT SIDE - LOGO */}
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">
          Grievance Portal
        </Link>
      </div>

      {/* RIGHT SIDE - LINKS */}
      <div className="navbar-nav">
        {/* NOT LOGGED IN */}
        {!user && (
          <>
            <Link to="/login">
              <Button variant="secondary">Login</Button>
            </Link>
            <Link to="/register">
              <Button>Register</Button>
            </Link>
          </>
        )}

        {/* STUDENT NAV */}
        {user && user.role === "student" && (
          <>
            <Link to="/student" className="nav-link">My Complaints</Link>
            <Link to="/new">
              <Button variant="primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>+ New</Button>
            </Link>
            <div className="badge-role badge-student">Student</div>
            <Button onClick={handleLogout} variant="danger" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              Logout
            </Button>
          </>
        )}

        {/* ADMIN NAV */}
        {user && user.role === "admin" && (
          <>
            <Link to="/admin" className="nav-link">Dashboard</Link>
            <div className="badge-role badge-admin">Admin</div>
            <Button onClick={handleLogout} variant="danger" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              Logout
            </Button>
          </>
        )}
      </div>
    </nav>
  );
}
