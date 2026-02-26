import { useState, useCallback } from "react";
import LogoDropzone from "./LogoDropzone";

const KEY = "resumeEducation";
const EMPTY_FORM = { school: "", degree: "", year: "", logo: null };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function EducationSection() {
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
      <h2>Education</h2>

      {items.map((item) => (
        <div key={item.id} className="item-row">
          <div className="item-logo">
            {item.logo ? (
              <img
                src={item.logo}
                alt={`${item.school} logo`}
                className="logo-img"
              />
            ) : (
              <span className="logo-empty-badge">No Logo</span>
            )}
          </div>
          <div className="item-body">
            <strong>{item.degree}</strong> — {item.school}
            {item.year && <p>{item.year}</p>}
          </div>
        </div>
      ))}

      {showForm ? (
        <form onSubmit={handleAdd} className="item-form">
          <div>
            <label htmlFor="edu-school">School / Institution</label>
            <br />
            <input
              id="edu-school"
              name="school"
              value={form.school}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="edu-degree">Degree / Field</label>
            <br />
            <input
              id="edu-degree"
              name="degree"
              value={form.degree}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="edu-year">Year</label>
            <br />
            <input
              id="edu-year"
              name="year"
              value={form.year}
              onChange={handleChange}
              placeholder="e.g. 2024"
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
        <button onClick={() => setShowForm(true)}>Add Education</button>
      )}
    </div>
  );
}

export default EducationSection;
