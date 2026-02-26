import { useState, useCallback } from "react";
import LogoDropzone from "./LogoDropzone";

const KEY = "resumeExperiences";
const EMPTY_FORM = { company: "", title: "", description: "", logo: null };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function ExperienceSection() {
  const [items, setItems] = useState(load);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const handleLogoChange = useCallback(
    (base64) => setForm((f) => ({ ...f, logo: base64 })),
    []
  );

  function handleAdd(e) {
    e.preventDefault();
    const updated = [...items, { ...form, id: Date.now() }];
    localStorage.setItem(KEY, JSON.stringify(updated));
    setItems(updated);
    setForm(EMPTY_FORM);
    setShowForm(false);
  }

  return (
    <div className="resumeSection">
      <h2>Experience</h2>

      {items.map((item) => (
        <div key={item.id} className="item-row">
          <div className="item-logo">
            {item.logo ? (
              <img
                src={item.logo}
                alt={`${item.company} logo`}
                className="logo-img"
              />
            ) : (
              <span className="logo-empty-badge">No Logo</span>
            )}
          </div>
          <div className="item-body">
            <strong>{item.title}</strong> at {item.company}
            {item.description && <p>{item.description}</p>}
          </div>
        </div>
      ))}

      {showForm ? (
        <form onSubmit={handleAdd} className="item-form">
          <div>
            <label htmlFor="exp-company">Company</label>
            <br />
            <input
              id="exp-company"
              name="company"
              value={form.company}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="exp-title">Job Title</label>
            <br />
            <input
              id="exp-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="exp-description">Description</label>
            <br />
            <textarea
              id="exp-description"
              name="description"
              value={form.description}
              onChange={handleChange}
            />
          </div>
          <div>
            <label>Logo</label>
            <LogoDropzone value={form.logo} onChange={handleLogoChange} />
          </div>
          <button type="submit">Save</button>
          <button type="button" onClick={() => setShowForm(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <button onClick={() => setShowForm(true)}>Add Experience</button>
      )}
    </div>
  );
}

export default ExperienceSection;
