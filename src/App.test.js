import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import UserInfoForm from "./components/UserInfoForm";
import App from "./App";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function renderForm(props = {}) {
  const onSave = props.onSave || jest.fn();
  const existingData =
    props.existingData !== undefined ? props.existingData : null;
  render(
    <MemoryRouter>
      <UserInfoForm existingData={existingData} onSave={onSave} />
    </MemoryRouter>
  );
  return { onSave };
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

test("shows Add heading when no existing data", () => {
  renderForm();
  expect(screen.getByText(/Add Personal Information/i)).toBeInTheDocument();
});

test("shows Update heading when existing data provided", () => {
  renderForm({
    existingData: {
      name: "Ada",
      phone: "+447911123456",
      email: "ada@example.com",
    },
  });
  expect(screen.getByText(/Update Personal Information/i)).toBeInTheDocument();
});

test("pre-fills fields with existing data", () => {
  renderForm({
    existingData: {
      name: "Ada",
      phone: "+447911123456",
      email: "ada@example.com",
    },
  });
  expect(screen.getByLabelText(/Name/i).value).toBe("Ada");
  expect(screen.getByLabelText(/Phone/i).value).toBe("+447911123456");
  expect(screen.getByLabelText(/Email/i).value).toBe("ada@example.com");
});

// ---------------------------------------------------------------------------
// Validation — phone
// ---------------------------------------------------------------------------

test("shows phone error when phone is missing country code", () => {
  renderForm();
  fireEvent.change(screen.getByLabelText(/Name/i), {
    target: { value: "Ada" },
  });
  fireEvent.change(screen.getByLabelText(/Phone/i), {
    target: { value: "07911123456" },
  });
  fireEvent.change(screen.getByLabelText(/Email/i), {
    target: { value: "ada@example.com" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Save/i }));
  expect(screen.getByText(/international format/i)).toBeInTheDocument();
});

test("shows phone error for empty phone field", () => {
  renderForm();
  fireEvent.change(screen.getByLabelText(/Name/i), {
    target: { value: "Ada" },
  });
  fireEvent.change(screen.getByLabelText(/Email/i), {
    target: { value: "ada@example.com" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Save/i }));
  expect(screen.getByText(/international format/i)).toBeInTheDocument();
});

// ---------------------------------------------------------------------------
// Validation — email
// ---------------------------------------------------------------------------

test("shows email error for invalid email", () => {
  renderForm();
  fireEvent.change(screen.getByLabelText(/Name/i), {
    target: { value: "Ada" },
  });
  fireEvent.change(screen.getByLabelText(/Phone/i), {
    target: { value: "+12025550123" },
  });
  fireEvent.change(screen.getByLabelText(/Email/i), {
    target: { value: "not-an-email" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Save/i }));
  expect(screen.getByText(/valid email/i)).toBeInTheDocument();
});

// ---------------------------------------------------------------------------
// Validation — name
// ---------------------------------------------------------------------------

test("shows name error when name is empty", () => {
  renderForm();
  fireEvent.change(screen.getByLabelText(/Phone/i), {
    target: { value: "+12025550123" },
  });
  fireEvent.change(screen.getByLabelText(/Email/i), {
    target: { value: "ada@example.com" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Save/i }));
  expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
});

// ---------------------------------------------------------------------------
// Successful submission
// ---------------------------------------------------------------------------

test("calls onSave with correct data on valid submission", () => {
  const { onSave } = renderForm();
  fireEvent.change(screen.getByLabelText(/Name/i), {
    target: { value: "Ada Lovelace" },
  });
  fireEvent.change(screen.getByLabelText(/Phone/i), {
    target: { value: "+12025550123" },
  });
  fireEvent.change(screen.getByLabelText(/Email/i), {
    target: { value: "ada@example.com" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Save/i }));
  expect(onSave).toHaveBeenCalledWith({
    name: "Ada Lovelace",
    phone: "+12025550123",
    email: "ada@example.com",
  });
});

test("calls onSave on valid update submission", () => {
  const { onSave } = renderForm({
    existingData: {
      name: "Ada",
      phone: "+447911123456",
      email: "ada@example.com",
    },
  });
  fireEvent.change(screen.getByLabelText(/Name/i), {
    target: { value: "Ada Lovelace" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Update/i }));
  expect(onSave).toHaveBeenCalledWith({
    name: "Ada Lovelace",
    phone: "+447911123456",
    email: "ada@example.com",
  });
});

// ---------------------------------------------------------------------------
// App — resume page user info display
// ---------------------------------------------------------------------------

test("shows Add Information button when no user info stored", () => {
  localStorage.clear();
  render(<App />);
  expect(
    screen.getByRole("button", { name: /Add Information/i })
  ).toBeInTheDocument();
});
