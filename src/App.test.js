import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("renders resume builder heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/resume builder/i);
  expect(headingElement).toBeInTheDocument();
});

test("submits education form to the server", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ id: 1 }),
  });

  render(<App />);

  await userEvent.click(screen.getByRole("button", { name: /add education/i }));
  await userEvent.type(screen.getByLabelText(/course/i), "Engineering");
  await userEvent.type(screen.getByLabelText(/school/i), "NYU");
  await userEvent.type(screen.getByLabelText(/start date/i), "October 2022");
  await userEvent.type(screen.getByLabelText(/end date/i), "August 2024");
  await userEvent.type(screen.getByLabelText(/grade/i), "86%");
  await userEvent.type(screen.getByLabelText(/logo url/i), "example-logo.png");

  await userEvent.click(
    screen.getByRole("button", { name: /save education/i })
  );

  expect(global.fetch).toHaveBeenCalledWith("/resume/education", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      course: "Engineering",
      school: "NYU",
      start_date: "October 2022",
      end_date: "August 2024",
      grade: "86%",
      logo: "example-logo.png",
    }),
  });

  expect(
    await screen.findByText(/education saved with id: 1/i)
  ).toBeInTheDocument();
  global.fetch.mockRestore();
});
