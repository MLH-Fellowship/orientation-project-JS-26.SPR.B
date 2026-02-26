import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Resume Builder", () => {
  render(<App />);
  const header = screen.getByText(/Resume Builder/i);
  expect(header).toBeInTheDocument();
});
