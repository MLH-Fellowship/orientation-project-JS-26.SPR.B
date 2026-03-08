import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders resume builder", () => {
  render(<App />);
  expect(screen.getByText("Resume Builder")).toBeInTheDocument();
});
