import "./App.css";
import { useState } from "react";

const initialExperienceForm = {
  title: "",
  company: "",
  start_date: "",
  end_date: "",
  description: "",
  logo: "",
};

function App() {
  const [isExperiencePageVisible, setIsExperiencePageVisible] = useState(false);
  const [experienceForm, setExperienceForm] = useState(initialExperienceForm);
  const [createdExperienceId, setCreatedExperienceId] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setExperienceForm((previousValue) => ({
      ...previousValue,
      [name]: value,
    }));
  };

  const handleExperienceSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setCreatedExperienceId(null);

    try {
      const response = await fetch("/resume/experience", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(experienceForm),
      });

      if (!response.ok) {
        throw new Error("Unable to create experience entry.");
      }

      const responseBody = await response.json();
      setCreatedExperienceId(responseBody.id);
      setExperienceForm(initialExperienceForm);
    } catch (error) {
      setSubmitError("Unable to save experience. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isExperiencePageVisible) {
    return (
      <div className="App">
        <h1>Resume Builder</h1>
        <div className="resumeSection experiencePage">
          <h2>Add Experience</h2>
          <form className="experienceForm" onSubmit={handleExperienceSubmit}>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              value={experienceForm.title}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              value={experienceForm.company}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="start_date">Start Date</label>
            <input
              id="start_date"
              name="start_date"
              value={experienceForm.start_date}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="end_date">End Date</label>
            <input
              id="end_date"
              name="end_date"
              value={experienceForm.end_date}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="description">Description</label>
            <input
              id="description"
              name="description"
              value={experienceForm.description}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="logo">Logo URL</label>
            <input
              id="logo"
              name="logo"
              value={experienceForm.logo}
              onChange={handleInputChange}
              required
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Experience"}
            </button>
          </form>

          {createdExperienceId !== null && (
            <p className="successMessage">
              Experience saved with id: {createdExperienceId}
            </p>
          )}

          {submitError && <p className="errorMessage">{submitError}</p>}

          <button
            type="button"
            onClick={() => setIsExperiencePageVisible(false)}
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
        <button onClick={() => setIsExperiencePageVisible(true)}>
          Add Experience
        </button>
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
