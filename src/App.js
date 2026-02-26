import "./App.css";
import ExperienceSection from "./components/ExperienceSection";
import EducationSection from "./components/EducationSection";
import SkillSection from "./components/SkillSection";

function App() {
  return (
    <div className="App">
      <h1>Resume Builder</h1>
      <ExperienceSection />
      <EducationSection />
      <SkillSection />
      <br />
      <button>Export</button>
    </div>
  );
}

export default App;
