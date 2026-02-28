import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("renders resume builder heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/resume builder/i);
  expect(headingElement).toBeInTheDocument();
});

test("submits experience form to the server", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ id: 1 }),
  });

  render(<App />);

  await userEvent.click(
    screen.getByRole("button", { name: /add experience/i })
  );
  await userEvent.type(screen.getByLabelText(/title/i), "Software Developer");
  await userEvent.type(screen.getByLabelText(/company/i), "A Cooler Company");
  await userEvent.type(screen.getByLabelText(/start date/i), "October 2022");
  await userEvent.type(screen.getByLabelText(/end date/i), "Present");
  await userEvent.type(
    screen.getByLabelText(/description/i),
    "Writing JavaScript Code"
  );
  await userEvent.type(screen.getByLabelText(/logo url/i), "example-logo.png");

  await userEvent.click(
    screen.getByRole("button", { name: /save experience/i })
  );

  expect(global.fetch).toHaveBeenCalledWith("/resume/experience", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: "Software Developer",
      company: "A Cooler Company",
      start_date: "October 2022",
      end_date: "Present",
      description: "Writing JavaScript Code",
      logo: "example-logo.png",
    }),
  });

  expect(
    await screen.findByText(/experience saved with id: 1/i)
  ).toBeInTheDocument();
  global.fetch.mockRestore();
});
