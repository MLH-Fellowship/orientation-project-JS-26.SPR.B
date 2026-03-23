import React, { useState } from "react";
import "./UserInfo.css";

function UserInfo() {
  const [userInfo, setUserInfo] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState({});

  const validatePhone = (phone) => {
    const phoneRegex = /^\+\d{1,3}\s?\d{4,14}$/;
    return phoneRegex.test(phone);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!validatePhone(formData.phone)) {
      newErrors.phone =
        "Phone must start with international country code (e.g. +1 1234567890)";
    }
    if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setUserInfo({ ...formData });
    setIsEditing(false);
  };

  const handleEdit = () => {
    setFormData({ ...userInfo });
    setIsEditing(true);
  };

  const handleCancel = () => {
    if (userInfo) {
      setFormData({ ...userInfo });
    } else {
      setFormData({ name: "", phone: "", email: "" });
    }
    setErrors({});
    setIsEditing(false);
  };

  if (!userInfo && !isEditing) {
    return (
      <div className="userInfoSection">
        <h2>Personal Information</h2>
        <p>No personal information added yet.</p>
        <button onClick={() => setIsEditing(true)}>Add Info</button>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div className="userInfoSection">
        <h2>{userInfo ? "Update" : "Add"} Personal Information</h2>
        <form onSubmit={handleSubmit}>
          <div className="formGroup">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>
          <div className="formGroup">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 1234567890"
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>
          <div className="formGroup">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          <div className="formActions">
            <button type="submit">Save</button>
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="userInfoSection">
      <h2>Personal Information</h2>
      <div className="userInfoDisplay">
        <p className="userName">{userInfo.name}</p>
        <p>
          {userInfo.phone} | {userInfo.email}
        </p>
      </div>
      <button onClick={handleEdit}>Edit Info</button>
    </div>
  );
}

export default UserInfo;
