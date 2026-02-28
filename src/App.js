import "./App.css";
import { useState } from "react";

const initialEducationForm = {
  course: "",
  school: "",
  start_date: "",
  end_date: "",
  grade: "",
  logo: "",
};

function App() {
  const [isEducationPageVisible, setIsEducationPageVisible] = useState(false);
  const [educationForm, setEducationForm] = useState(initialEducationForm);
  const [createdEducationId, setCreatedEducationId] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEducationForm((previousValue) => ({
      ...previousValue,
      [name]: value,
    }));
  };

  const handleEducationSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setCreatedEducationId(null);

    try {
      const response = await fetch("/resume/education", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(educationForm),
      });

      if (!response.ok) {
        throw new Error("Unable to create education entry.");
      }

      const responseBody = await response.json();
      setCreatedEducationId(responseBody.id);
      setEducationForm(initialEducationForm);
    } catch (error) {
      setSubmitError("Unable to save education. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isEducationPageVisible) {
    return (
      <div className="App">
        <h1>Resume Builder</h1>
        <div className="resumeSection educationPage">
          <h2>Add Education</h2>
          <form className="educationForm" onSubmit={handleEducationSubmit}>
            <label htmlFor="course">Course</label>
            <input
              id="course"
              name="course"
              value={educationForm.course}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="school">School</label>
            <input
              id="school"
              name="school"
              value={educationForm.school}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="start_date">Start Date</label>
            <input
              id="start_date"
              name="start_date"
              value={educationForm.start_date}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="end_date">End Date</label>
            <input
              id="end_date"
              name="end_date"
              value={educationForm.end_date}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="grade">Grade</label>
            <input
              id="grade"
              name="grade"
              value={educationForm.grade}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="logo">Logo URL</label>
            <input
              id="logo"
              name="logo"
              value={educationForm.logo}
              onChange={handleInputChange}
              required
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Education"}
            </button>
          </form>

          {createdEducationId !== null && (
            <p className="successMessage">
              Education saved with id: {createdEducationId}
            </p>
          )}

          {submitError && <p className="errorMessage">{submitError}</p>}

          <button
            type="button"
            onClick={() => setIsEducationPageVisible(false)}
          >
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
        <button onClick={() => setIsEducationPageVisible(true)}>
          Add Education
        </button>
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
