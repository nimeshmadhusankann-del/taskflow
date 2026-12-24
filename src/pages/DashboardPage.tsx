import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTaskStore } from "../store/taskStore";
import { getTasks } from "../services/taskService";
import StatCard from "../components/StatCard";

function DashboardPage() {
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

  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = total - completed;

  const highPriority = tasks.filter(
    (task) =>
      task.priority === "High" && task.status === "Pending"
  ).length;

  const progress =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  if (error) return <p>{error}</p>;
  if (!initialized) return <p>Loading dashboard...</p>;

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Here is your task overview.</p>

      <div className="stats-grid">
        <StatCard title="Total Tasks" value={total} />
        <StatCard title="Completed" value={completed} />
        <StatCard title="Pending" value={pending} />
        <StatCard title="High Priority Pending" value={highPriority} />
      </div>

      <h2>Completion Progress</h2>

      <progress
        value={progress}
        max={100}
        aria-label="Task completion progress"
      />

      <p>{progress}% Completed</p>

      <Link to="/tasks">Manage Tasks</Link>
    </main>
  );
}

export default DashboardPage;