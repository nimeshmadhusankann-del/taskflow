import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTaskStore } from "../store/taskStore";
import { getTasks } from "../services/taskService";

function TaskDetailsPage() {
  const { id } = useParams();

  const tasks = useTaskStore((state) => state.tasks);
  const initialized = useTaskStore((state) => state.initialized);
  const setTasks = useTaskStore((state) => state.setTasks);

  const [error, setError] = useState("");

  useEffect(() => {
    if (initialized) return;

    getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to load tasks"));
  }, [initialized, setTasks]);

  const task = tasks.find((task) => task.id === Number(id));

  if (error) return <p>{error}</p>;

  if (!initialized) return <p>Loading task...</p>;

  if (!task) {
    return (
      <main>
        <h1>Task not found</h1>
        <Link to="/tasks">Back to Tasks</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <p>Priority: {task.priority}</p>
      <p>Status: {task.status}</p>
      <p>Due Date: {task.dueDate}</p>

      <Link to="/tasks">Back to Tasks</Link>
    </main>
  );
}

export default TaskDetailsPage;