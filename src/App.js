import "./App.css";
import { useState } from "react";
import {
  User,
  validatePhoneNumber,
  validateEmail,
  validateUser,
} from "./model/User";

function App() {
  const [user, setUser] = useState(new User());
  const [errors, setErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const updatedUser = new User({ ...user.toJSON(), [name]: value });
    setUser(updatedUser);
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSave = () => {
    const validation = validateUser(user);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setErrors({});
  };

  const validateField = (name, value) => {
    if (name === "phoneNumber") {
      return validatePhoneNumber(value);
    }
    if (name === "email") {
      return validateEmail(value);
    }
    return { valid: true, error: null };
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const validation = validateField(name, value);
    if (!validation.valid) {
      setErrors({ ...errors, [name]: validation.error });
    }
  };

  return (
    <div className="App">
      <h1>Resume Builder</h1>
      <div className="resumeSection">
        <h2>Personal Details</h2>
        {isEditing ? (
          <div>
            <div>
              <label>
                Name:
                <input
                  type="text"
                  name="name"
                  value={user.getName()}
                  onChange={handleInputChange}
                  onBlur={(e) => handleBlur(e)}
                />
              </label>
              {errors.name && <span className="error">{errors.name}</span>}
            </div>
            <div>
              <label>
                Phone Number (include country code, e.g., +1234567890):
                <input
                  type="tel"
                  name="phoneNumber"
                  value={user.getPhoneNumber()}
                  onChange={handleInputChange}
                  onBlur={(e) => handleBlur(e)}
                />
              </label>
              {errors.phoneNumber && (
                <span className="error">{errors.phoneNumber}</span>
              )}
            </div>
            <div>
              <label>
                Email:
                <input
                  type="email"
                  name="email"
                  value={user.getEmail()}
                  onChange={handleInputChange}
                  onBlur={(e) => handleBlur(e)}
                />
              </label>
              {errors.email && <span className="error">{errors.email}</span>}
            </div>
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
          </div>
        ) : (
          <div>
            {user.getName() || user.getPhoneNumber() || user.getEmail() ? (
              <div>
                <p>Name: {user.getName()}</p>
                <p>Phone: {user.getPhoneNumber()}</p>
                <p>Email: {user.getEmail()}</p>
              </div>
            ) : (
              <p>No personal details added yet.</p>
            )}
            <button onClick={() => setIsEditing(true)}>
              {user.getName() || user.getPhoneNumber() || user.getEmail()
                ? "Update Details"
                : "Add Details"}
            </button>
          </div>
        )}
      </div>
      <div className="resumeSection">
        <h2>Experience</h2>
        <p>Experience Placeholder</p>
        <button>Add Experience</button>
        <br></br>
      </div>
      <div className="resumeSection">
        <h2>Education</h2>
        <p>Education Placeholder</p>
        <button>Add Education</button>
        <br></br>
      </div>
      <div className="resumeSection">
        <h2>Skills</h2>
        <p>Skill Placeholder</p>
        <button>Add Skill</button>
        <br></br>
      </div>
      <br></br>
      <button>Export</button>
    </div>
  );
}

export default App;
