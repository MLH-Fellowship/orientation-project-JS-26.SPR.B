import "./App.css";
import { useState } from "react";

const initialSkillForm = {
  name: "",
  proficiency: "",
  logo: "",
};

function App() {
  const [isSkillPageVisible, setIsSkillPageVisible] = useState(false);
  const [skillForm, setSkillForm] = useState(initialSkillForm);
  const [createdSkillId, setCreatedSkillId] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setSkillForm((previousValue) => ({
      ...previousValue,
      [name]: value,
    }));
  };

  const handleSkillSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setCreatedSkillId(null);

    try {
      const response = await fetch("/resume/skill", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(skillForm),
      });

      if (!response.ok) {
        throw new Error("Unable to create skill entry.");
      }

      const responseBody = await response.json();
      setCreatedSkillId(responseBody.id);
      setSkillForm(initialSkillForm);
    } catch (error) {
      setSubmitError("Unable to save skill. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSkillPageVisible) {
    return (
      <div className="App">
        <h1>Resume Builder</h1>
        <div className="resumeSection skillPage">
          <h2>Add Skill</h2>
          <form className="skillForm" onSubmit={handleSkillSubmit}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              value={skillForm.name}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="proficiency">Proficiency</label>
            <input
              id="proficiency"
              name="proficiency"
              value={skillForm.proficiency}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="logo">Logo URL</label>
            <input
              id="logo"
              name="logo"
              value={skillForm.logo}
              onChange={handleInputChange}
              required
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Skill"}
            </button>
          </form>

          {createdSkillId !== null && (
            <p className="successMessage">
              Skill saved with id: {createdSkillId}
            </p>
          )}

          {submitError && <p className="errorMessage">{submitError}</p>}

          <button type="button" onClick={() => setIsSkillPageVisible(false)}>
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>Resume Builder</h1>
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
        <button onClick={() => setIsSkillPageVisible(true)}>Add Skill</button>
        <br></br>
      </div>
      <br></br>
      <button>Export</button>
    </div>
  );
}

export default App;
