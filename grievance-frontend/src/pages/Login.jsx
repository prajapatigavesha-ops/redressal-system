import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser?.role === "admin") navigate("/admin");
      else navigate("/");
    } catch (err) {
      setError(err.message || t('auth.login.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <Card className="auth-card glass-card" >
        <h2 className="auth-title text-gradient">{t('auth.login.title')}</h2>
        <p className="auth-subtitle">
          {t('auth.login.subtitle')}
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            label={t('auth.login.emailLabel')}
            type="email"
            placeholder={t('auth.login.emailLabel')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label={t('auth.login.passwordLabel')}
            type="password"
            placeholder={t('auth.login.passwordLabel')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" isLoading={loading} className="auth-btn">
            {t('auth.login.submitBtn')}
          </Button>
        </form>

        <p className="auth-footer">
          {t('auth.login.footerText')}{" "}
          <Link to="/register" className="auth-link">
            {t('auth.login.registerLink')}
          </Link>
        </p>
      </Card>
    </div>
  );
}
