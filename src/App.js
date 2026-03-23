import { useRef } from "react";
import html2pdf from "html2pdf.js";
import "./App.css";

function App() {
  const resumeRef = useRef();

  const handleExport = () => {
    const element = resumeRef.current;
    const options = {
      margin: 10,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
    };

    element.classList.add("exporting");
    html2pdf()
      .set(options)
      .from(element)
      .save()
      .then(() => {
        element.classList.remove("exporting");
      });
  };

  return (
    <div className="App">
      <h1>Resume Builder</h1>
      <div ref={resumeRef} className="resumeContent">
        <div className="resumeSection">
          <h2>Experience</h2>
          <p>Experience Placeholder</p>
          <button className="no-print">Add Experience</button>
          <br></br>
        </div>
        <div className="resumeSection">
          <h2>Education</h2>
          <p>Education Placeholder</p>
          <button className="no-print">Add Education</button>
          <br></br>
        </div>
        <div className="resumeSection">
          <h2>Skills</h2>
          <p>Skill Placeholder</p>
          <button className="no-print">Add Skill</button>
          <br></br>
        </div>
      </div>
      <br></br>
      <button onClick={handleExport}>Export as PDF</button>
    </div>
  );
}

export default App;
