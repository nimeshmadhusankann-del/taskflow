import { useEffect, useState } from "react";
import { getTasks } from "./services/taskService";
import { useTaskStore } from "./store/taskStore";
import TaskForm from "./components/TaskForm";

function App() {
  const tasks = useTaskStore((state) => state.tasks);
  const setTasks = useTaskStore((state) => state.setTasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to load tasks"))
      .finally(() => setLoading(false));
  }, [setTasks]);

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main>
      <h1>TaskFlow</h1>
      <p>Manage your daily tasks</p>
      <TaskForm />

      {tasks.length === 0 && <p>No tasks available.</p>}

      {tasks.map((task) => (
        <div key={task.id}>
          <h2>{task.title}</h2>
          <p>{task.description}</p>
          <p>Priority: {task.priority}</p>
          <p>Status: {task.status}</p>
          <p>Due date: {task.dueDate}</p>

          <button onClick={() => toggleTask(task.id)}>
            {task.status === "Pending"
              ? "Mark as Completed"
              : "Mark as Pending"}
          </button>

          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to delete this task?")) {
                deleteTask(task.id);
              }
            }}
          >
            Delete
          </button>

          <hr />
        </div>
      ))}
    </main>
  );
}

export default App;