import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import UserInfoForm from "./components/UserInfoForm";

const USER_INFO_KEY = "resumeUserInfo";

function loadUserInfo() {
  try {
    const raw = localStorage.getItem(USER_INFO_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveUserInfo(data) {
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(data));
}

function Resume({ userInfo }) {
  const navigate = useNavigate();

  return (
    <div className="App">
      <h1>Resume Builder</h1>

      <div className="resumeSection">
        <h2>Personal Information</h2>
        {userInfo ? (
          <>
            <p>
              <strong>Name:</strong> {userInfo.name}
            </p>
            <p>
              <strong>Phone:</strong> {userInfo.phone}
            </p>
            <p>
              <strong>Email:</strong> {userInfo.email}
            </p>
            <button onClick={() => navigate("/user/edit")}>
              Update Information
            </button>
          </>
        ) : (
          <>
            <p>No personal information added yet.</p>
            <button onClick={() => navigate("/user/add")}>
              Add Information
            </button>
          </>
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

function App() {
  const [userInfo, setUserInfo] = useState(loadUserInfo);

  function handleSave(data) {
    saveUserInfo(data);
    setUserInfo(data);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Resume userInfo={userInfo} onUserInfoSave={handleSave} />}
        />
        <Route
          path="/user/add"
          element={<UserInfoForm existingData={null} onSave={handleSave} />}
        />
        <Route
          path="/user/edit"
          element={<UserInfoForm existingData={userInfo} onSave={handleSave} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
