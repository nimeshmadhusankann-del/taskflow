import { beforeEach, describe, expect, it } from "vitest";
import { useTaskStore } from "../store/taskStore";
import type { Task } from "../types/Task";

const taskData: Omit<Task, "id"> = {
  title: "Study React",
  description: "Practice React components",
  priority: "High",
  status: "Pending",
  dueDate: "2027-01-07",
};

describe("Task Store", () => {
  beforeEach(() => {
    useTaskStore.setState({
      tasks: [],
      initialized: false,
    });

    useTaskStore.getState().setTasks([
      { id: 1, ...taskData },
    ]);
  });

  it("should add a new task", () => {
    useTaskStore.getState().addTask({
      ...taskData,
      title: "New Task",
    });

    const tasks = useTaskStore.getState().tasks;

    expect(tasks).toHaveLength(2);
    expect(tasks[1].title).toBe("New Task");
  });

  it("should update task details", () => {
    useTaskStore.getState().updateTask(1, {
      title: "Updated Task",
    });

    expect(useTaskStore.getState().tasks[0].title)
      .toBe("Updated Task");
  });

  it("should delete a task", () => {
    useTaskStore.getState().deleteTask(1);

    expect(useTaskStore.getState().tasks).toHaveLength(0);
  });

  it("should toggle task status", () => {
    useTaskStore.getState().toggleTask(1);

    expect(useTaskStore.getState().tasks[0].status)
      .toBe("Completed");

    useTaskStore.getState().toggleTask(1);

    expect(useTaskStore.getState().tasks[0].status)
      .toBe("Pending");
  });

  it("should not overwrite initialized tasks", () => {
    useTaskStore.getState().setTasks([]);

    expect(useTaskStore.getState().tasks).toHaveLength(1);
  });
});