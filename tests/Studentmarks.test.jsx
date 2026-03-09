import Studentmarks from "../src/components/Studentmarks"
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";


test("shows pass when mark is above 50", async () => {
  render(<Studentmarks/>);

  const input = screen.getByPlaceholderText("Enter your mark");
  const button = screen.getByText("Ok");

  await userEvent.type(input, "75");
  await userEvent.click(button);

  expect(screen.getByText("pass")).toBeInTheDocument();
});

test("shows fail when mark is 50 or below", async () => {
  render(<Studentmarks/>);

  const input = screen.getByPlaceholderText("Enter your mark");
  const button = screen.getByText("Ok");

  await userEvent.type(input, "40");
  await userEvent.click(button);

  expect(screen.getByText("fail")).toBeInTheDocument();
});