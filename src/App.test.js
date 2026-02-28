import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("renders resume builder heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/resume builder/i);
  expect(headingElement).toBeInTheDocument();
});

test("submits skill form to the server", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ id: 1 }),
  });

  render(<App />);

  await userEvent.click(screen.getByRole("button", { name: /add skill/i }));
  await userEvent.type(screen.getByLabelText(/name/i), "JavaScript");
  await userEvent.type(screen.getByLabelText(/proficiency/i), "2-4 years");
  await userEvent.type(screen.getByLabelText(/logo url/i), "example-logo.png");

  await userEvent.click(screen.getByRole("button", { name: /save skill/i }));

  expect(global.fetch).toHaveBeenCalledWith("/resume/skill", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: "JavaScript",
      proficiency: "2-4 years",
      logo: "example-logo.png",
    }),
  });

  expect(
    await screen.findByText(/skill saved with id: 1/i)
  ).toBeInTheDocument();
  global.fetch.mockRestore();
});
