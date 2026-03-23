import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    role: "student"
  });

  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await register(
        formData.name,
        formData.email,
        formData.password,
        formData.department,
        formData.role
      );
      navigate(formData.role === "admin" ? "/admin" : "/student");
    } catch (err) {
      setError(t('auth.register.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <Card className="register-card glass-card">
        <h2 className="auth-title text-gradient">{t('auth.register.title')}</h2>
        <p className="auth-subtitle">
          {t('auth.register.subtitle')}
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            label={t('auth.register.nameLabel')}
            name="name"
            placeholder={t('auth.register.nameLabel')}
            value={formData.name}
            onChange={handleChange}
            required
          />

          <Input
            label={t('auth.register.emailLabel')}
            type="email"
            name="email"
            placeholder={t('auth.register.emailLabel')}
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Input
            label={t('auth.register.passwordLabel')}
            type="password"
            name="password"
            placeholder={t('auth.register.passwordLabel')}
            value={formData.password}
            onChange={handleChange}
            required
          />

          <div className="auth-grid">
            <Input
              label={t('auth.register.deptLabel')}
              name="department"
              placeholder={t('auth.register.deptLabel')}
              value={formData.department}
              onChange={handleChange}
            />

            <div className="input-group">
              <label className="input-label">{t('auth.register.roleLabel')}</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="input-field"
              >
                <option value="student">{t('navbar.student')}</option>
                <option value="admin">{t('navbar.admin')}</option>
                <option value="other">{t('navbar.other')}</option>
              </select>
            </div>
          </div>

          <Button type="submit" isLoading={loading} className="auth-btn">
            {t('auth.register.submitBtn')}
          </Button>
        </form>

        <p className="auth-footer">
          {t('auth.register.footerText')}{" "}
          <Link to="/login" className="auth-link">
            {t('auth.register.loginLink')}
          </Link>
        </p>
      </Card>
    </div>
  );
}
