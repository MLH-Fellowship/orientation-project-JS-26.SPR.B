import { useState, useCallback } from "react";
import LogoDropzone from "./LogoDropzone";

const KEY = "resumeSkills";
const EMPTY_FORM = { name: "", logo: null };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function SkillSection() {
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
      <h2>Skills</h2>

      <div className="skills-grid">
        {items.map((item) => (
          <div key={item.id} className="skill-chip">
            {item.logo ? (
              <img
                src={item.logo}
                alt={`${item.name} logo`}
                className="logo-img skill-logo"
              />
            ) : (
              <span className="logo-empty-badge">No Logo</span>
            )}
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      {showForm ? (
        <form onSubmit={handleAdd} className="item-form">
          <div>
            <label htmlFor="skill-name">Skill Name</label>
            <br />
            <input
              id="skill-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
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
        <button onClick={() => setShowForm(true)}>Add Skill</button>
      )}
    </div>
  );
}

export default SkillSection;
