import React, { useState, useEffect } from "react";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

export default function AddSkill() {
  const [formData, setFormData] = useState({
    name: "",
    proficiency: "",
    logo: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${BASE_URL}/resume/skill`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to add skill");
      }

      const data = await response.json();

      setMessage(`Skill added successfully! ID: ${data.id}`);

      // Reset form
      setFormData({
        name: "",
        proficiency: "",
        logo: "",
      });

      // Close form after success
      setShowForm(false);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setFormData({
      name: "",
      proficiency: "",
      logo: "",
    });
  };

  return (
    <div style={{ marginTop: "1rem" }}>
      {!showForm && (
        <button onClick={() => setShowForm(true)}>Add Skill</button>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
          <div>
            <label>Name</label>
            <br />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Proficiency</label>
            <br />
            <input
              type="text"
              name="proficiency"
              value={formData.proficiency}
              onChange={handleChange}
              placeholder="e.g. 2-4 years"
              required
            />
          </div>

          <div>
            <label>Logo (URL)</label>
            <br />
            <input
              type="text"
              name="logo"
              value={formData.logo}
              onChange={handleChange}
              placeholder="https://example.com/logo.png"
              required
            />
          </div>

          <div style={{ marginTop: "1rem" }}>
            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              style={{ marginLeft: "0.5rem" }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {message && <p>{message}</p>}
    </div>
  );
}
