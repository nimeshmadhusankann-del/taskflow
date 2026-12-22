import { useEffect, useState } from "react";
import { getTasks } from "./services/taskService";
import { useTaskStore } from "./store/taskStore";
import TaskForm from "./components/TaskForm";

function App() {
  const tasks = useTaskStore((state) => state.tasks);
  const initialized = useTaskStore((state) => state.initialized);
  const setTasks = useTaskStore((state) => state.setTasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const editingTask = tasks.find((task) => task.id === editingId);

  useEffect(() => {
    if (initialized) return;

    getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to load tasks"));
  }, [initialized, setTasks]);

  if (error) return <p>{error}</p>;
  if (!initialized) return <p>Loading tasks...</p>;

  return (
    <main>
      <h1>TaskFlow</h1>
      <p>Manage your daily tasks</p>

      <TaskForm
        key={editingTask?.id ?? "new"}
        task={editingTask}
        onCancel={() => setEditingId(null)}
        onUpdated={() => {
          setEditingId(null);
          setMessage("Task updated successfully!");
        }}
      />

      <p role="status">{message}</p>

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
              setEditingId(task.id);
              setMessage("");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Edit
          </button>

          <button
            onClick={() => {
              if (window.confirm("Delete this task?")) {
                deleteTask(task.id);

                if (editingId === task.id) {
                  setEditingId(null);
                }

                setMessage("Task deleted successfully!");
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