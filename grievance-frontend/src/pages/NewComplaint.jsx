import { useState } from "react";
import { useTranslation } from "react-i18next";
import { apiRequest } from "../api/api";
import { useNavigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function NewComplaint() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Academic");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiRequest("/complaints", "POST", {
        title,
        description,
        category
      });
      navigate("/student");
    } catch (err) {
      alert(t('newComplaint.errorAlert'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="new-complaint-wrapper">
      <Card className="new-complaint-card">
        <h2 className="new-complaint-title text-gradient">
          {t('newComplaint.title')}
        </h2>

        <p className="new-complaint-subtitle">
          {t('newComplaint.subtitle')}
        </p>

        <form onSubmit={handleSubmit} className="new-complaint-form">
          <Input
            label={t('newComplaint.labels.subject')}
            placeholder={t('newComplaint.placeholders.subject')}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="new-complaint-group">
            <label className="input-label">{t('newComplaint.labels.category')}</label>
            <input
              className="input-field"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder={t('newComplaint.placeholders.category')}
            />
          </div>

          <div className="new-complaint-group">
            <label className="input-label">{t('newComplaint.labels.description')}</label>
            <textarea
              className="input-field"
              rows="5"
              placeholder={t('newComplaint.placeholders.description')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              style={{ resize: "vertical" }}
            />
          </div>

          <Button
            type="submit"
            isLoading={loading}
            className="new-complaint-btn"
          >
            {loading ? t('newComplaint.submitting') : t('newComplaint.submitButton')}
          </Button>
        </form>
      </Card>
    </div>
  );
}
