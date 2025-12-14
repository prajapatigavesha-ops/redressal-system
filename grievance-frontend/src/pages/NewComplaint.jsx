import { useState } from "react";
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
      alert("Failed to submit complaint");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="new-complaint-wrapper">
      <Card className="new-complaint-card">
        <h2 className="new-complaint-title text-gradient">
          Log a New Grievance
        </h2>

        <p className="new-complaint-subtitle">
          Provide accurate details so we can resolve your issue faster
        </p>

        <form onSubmit={handleSubmit} className="new-complaint-form">
          <Input
            label="Subject / Title"
            placeholder="Brief summary of the issue"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="new-complaint-group">
            <label className="input-label">Category</label>
            <input
              className="input-field"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Academic, Hostel, Transport"
            />
          </div>

          <div className="new-complaint-group">
            <label className="input-label">Description</label>
            <textarea
              className="input-field"
              rows="5"
              placeholder="Detailed description of your grievance..."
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
            Submit Complaint
          </Button>
        </form>
      </Card>
    </div>
  );
}
