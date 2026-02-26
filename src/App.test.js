import { render, screen, fireEvent } from "@testing-library/react";
import LogoDropzone from "./components/LogoDropzone";
import ExperienceSection from "./components/ExperienceSection";
import EducationSection from "./components/EducationSection";
import SkillSection from "./components/SkillSection";
import App from "./App";

// react-dropzone uses File API — provide a minimal stub for jsdom
global.URL.createObjectURL = jest.fn();

beforeEach(() => {
  localStorage.clear();
});

// ---------------------------------------------------------------------------
// LogoDropzone
// ---------------------------------------------------------------------------

test("shows No Logo badge and upload hint when value is empty", () => {
  render(<LogoDropzone value={null} onChange={jest.fn()} />);
  expect(screen.getByText("No Logo")).toBeInTheDocument();
  expect(screen.getByText(/Drag & drop a logo/i)).toBeInTheDocument();
});

test("shows logo image when value is provided", () => {
  render(
    <LogoDropzone value="data:image/png;base64,abc" onChange={jest.fn()} />
  );
  const img = screen.getByAltText("logo preview");
  expect(img).toBeInTheDocument();
  expect(img.src).toContain("data:image/png");
});

test("shows replace hint when image is already loaded", () => {
  render(
    <LogoDropzone value="data:image/png;base64,abc" onChange={jest.fn()} />
  );
  expect(screen.getByText(/Click or drag to replace/i)).toBeInTheDocument();
});

// ---------------------------------------------------------------------------
// ExperienceSection
// ---------------------------------------------------------------------------

test("renders Experience section with Add button", () => {
  render(<ExperienceSection />);
  expect(screen.getByText("Experience")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /Add Experience/i })
  ).toBeInTheDocument();
});

test("shows form when Add Experience is clicked", () => {
  render(<ExperienceSection />);
  fireEvent.click(screen.getByRole("button", { name: /Add Experience/i }));
  expect(screen.getByLabelText(/Company/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Job Title/i)).toBeInTheDocument();
  expect(screen.getByText("No Logo")).toBeInTheDocument();
});

test("adds experience item and shows No Logo badge when no logo uploaded", () => {
  render(<ExperienceSection />);
  fireEvent.click(screen.getByRole("button", { name: /Add Experience/i }));
  fireEvent.change(screen.getByLabelText(/Company/i), {
    target: { value: "Acme Corp" },
  });
  fireEvent.change(screen.getByLabelText(/Job Title/i), {
    target: { value: "Engineer" },
  });
  fireEvent.click(screen.getByRole("button", { name: /^Save$/i }));
  expect(screen.getByText(/Acme Corp/)).toBeInTheDocument();
  expect(screen.getByText("No Logo")).toBeInTheDocument();
});

test("hides form when Cancel is clicked", () => {
  render(<ExperienceSection />);
  fireEvent.click(screen.getByRole("button", { name: /Add Experience/i }));
  fireEvent.click(screen.getByRole("button", { name: /Cancel/i }));
  expect(screen.queryByLabelText(/Company/i)).not.toBeInTheDocument();
});

// ---------------------------------------------------------------------------
// EducationSection
// ---------------------------------------------------------------------------

test("renders Education section with Add button", () => {
  render(<EducationSection />);
  expect(screen.getByText("Education")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /Add Education/i })
  ).toBeInTheDocument();
});

test("adds education item and shows No Logo badge when no logo uploaded", () => {
  render(<EducationSection />);
  fireEvent.click(screen.getByRole("button", { name: /Add Education/i }));
  fireEvent.change(screen.getByLabelText(/School/i), {
    target: { value: "MIT" },
  });
  fireEvent.change(screen.getByLabelText(/Degree/i), {
    target: { value: "BSc Computer Science" },
  });
  fireEvent.click(screen.getByRole("button", { name: /^Save$/i }));
  expect(screen.getByText(/MIT/)).toBeInTheDocument();
  expect(screen.getByText("No Logo")).toBeInTheDocument();
});

// ---------------------------------------------------------------------------
// SkillSection
// ---------------------------------------------------------------------------

test("renders Skills section with Add button", () => {
  render(<SkillSection />);
  expect(screen.getByText("Skills")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /Add Skill/i })
  ).toBeInTheDocument();
});

test("adds skill item and shows No Logo badge when no logo uploaded", () => {
  render(<SkillSection />);
  fireEvent.click(screen.getByRole("button", { name: /Add Skill/i }));
  fireEvent.change(screen.getByLabelText(/Skill Name/i), {
    target: { value: "React" },
  });
  fireEvent.click(screen.getByRole("button", { name: /^Save$/i }));
  expect(screen.getByText("React")).toBeInTheDocument();
  expect(screen.getByText("No Logo")).toBeInTheDocument();
});

// ---------------------------------------------------------------------------
// App integration
// ---------------------------------------------------------------------------

test("renders all three sections", () => {
  render(<App />);
  expect(screen.getByText("Experience")).toBeInTheDocument();
  expect(screen.getByText("Education")).toBeInTheDocument();
  expect(screen.getByText("Skills")).toBeInTheDocument();
});
