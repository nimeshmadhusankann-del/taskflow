import { useEffect, useState } from "react";
import type { Task } from "./types/Task";
import { getTasks } from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to load tasks"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main>
      <h1>TaskFlow</h1>
      <p>Manage your daily tasks</p>

      {tasks.length === 0 && <p>No tasks available.</p>}

      {tasks.map((task) => (
        <div key={task.id}>
          <h2>{task.title}</h2>
          <p>{task.description}</p>
          <p>Priority: {task.priority}</p>
          <p>Status: {task.status}</p>
          <p>Due date: {task.dueDate}</p>
          <hr />
        </div>
      ))}
    </main>
  );
}

export default App;