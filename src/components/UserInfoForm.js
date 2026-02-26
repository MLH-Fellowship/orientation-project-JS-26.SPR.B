import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PHONE_REGEX = /^\+[1-9]\d{6,14}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function UserInfoForm({ existingData, onSave }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: existingData?.name || "",
    phone: existingData?.phone || "",
    email: existingData?.email || "",
  });
  const [errors, setErrors] = useState({});

  function validate(fields) {
    const errs = {};
    if (!fields.name.trim()) {
      errs.name = "Name is required.";
    }
    if (!PHONE_REGEX.test(fields.phone)) {
      errs.phone = "Phone must be in international format (e.g. +12025550123).";
    }
    if (!EMAIL_REGEX.test(fields.email)) {
      errs.email = "Enter a valid email address.";
    }
    return errs;
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave(form);
    navigate("/");
  }

  const isEditing = Boolean(existingData);

  return (
    <div className="resumeSection">
      <h2>{isEditing ? "Update" : "Add"} Personal Information</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Name</label>
          <br />
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="phone">Phone Number</label>
          <br />
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+12025550123"
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="email">Email Address</label>
          <br />
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <br />
        <button type="submit">{isEditing ? "Update" : "Save"}</button>
        <button type="button" onClick={() => navigate("/")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default UserInfoForm;
