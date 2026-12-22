import { useState } from "react";
import type { FormEvent } from "react";
import type { Task } from "../types/Task";
import { useTaskStore } from "../store/taskStore";

interface TaskFormProps {
  task?: Task;
  onCancel?: () => void;
  onUpdated?: () => void;
}

function TaskForm({ task, onCancel, onUpdated }: TaskFormProps) {
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);

  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [priority, setPriority] = useState<Task["priority"]>(
    task?.priority ?? "Medium"
  );
  const [dueDate, setDueDate] = useState(task?.dueDate ?? "");
  const [message, setMessage] = useState("");

  const isValid =
    title.trim().length >= 3 &&
    title.trim().length <= 60 &&
    description.trim().length >= 5 &&
    dueDate !== "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid) return;

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
    };

    if (task) {
      updateTask(task.id, taskData);
      onUpdated?.();
    } else {
      addTask({
        ...taskData,
        status: "Pending",
      });

      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
      setMessage("Task added successfully!");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{task ? "Edit Task" : "Add New Task"}</h2>

      <div>
        <label htmlFor="title">Task Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={60}
          required
        />
        {title.length > 0 && title.trim().length < 3 && (
          <p>Title must contain at least 3 characters.</p>
        )}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        {description.length > 0 && description.trim().length < 5 && (
          <p>Description must contain at least 5 characters.</p>
        )}
      </div>

      <div>
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as Task["priority"])
          }
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div>
        <label htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
      </div>

      <button type="submit" disabled={!isValid}>
        {task ? "Save Changes" : "Add Task"}
      </button>

      {task && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}

      <p role="status">{message}</p>
    </form>
  );
}

export default TaskForm;