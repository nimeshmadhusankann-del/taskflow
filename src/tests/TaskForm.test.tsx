import {
  beforeEach,
  afterEach,
  describe,
  expect,
  it,
} from "vitest";

import {
  render,
  screen,
  fireEvent,
  cleanup,
} from "@testing-library/react";

import "@testing-library/jest-dom/vitest";

import TaskForm from "../components/TaskForm";
import { useTaskStore } from "../store/taskStore";

describe("Task Form", () => {
  beforeEach(() => {
    useTaskStore.setState({
      tasks: [],
      initialized: true,
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("should disable submission when the form is empty", () => {
    render(<TaskForm />);

    expect(
      screen.getByRole("button", { name: "Add Task" })
    ).toBeDisabled();
  });

  it("should create a task with valid input", () => {
    render(<TaskForm />);

    fireEvent.change(screen.getByLabelText("Task Title"), {
      target: { value: "Study React" },
    });

    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "Practice React components" },
    });

    fireEvent.change(screen.getByLabelText("Priority"), {
      target: { value: "High" },
    });

    fireEvent.change(screen.getByLabelText("Due Date"), {
      target: { value: "2027-01-07" },
    });

    const button = screen.getByRole("button", {
      name: "Add Task",
    });

    expect(button).toBeEnabled();

    fireEvent.click(button);

    expect(useTaskStore.getState().tasks).toHaveLength(1);

    expect(useTaskStore.getState().tasks[0].title)
      .toBe("Study React");
  });
});