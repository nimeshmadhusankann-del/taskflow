import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks } from "../services/taskService";
import { useTaskStore } from "../store/taskStore";
import TaskForm from "../components/TaskForm";

function TasksPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const initialized = useTaskStore((state) => state.initialized);
  const setTasks = useTaskStore((state) => state.setTasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Default");

  const editingTask = tasks.find((task) => task.id === editingId);

  useEffect(() => {
    if (initialized) return;

    getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to load tasks"));
  }, [initialized, setTasks]);

  const filteredTasks = tasks.filter((task) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  if (sortBy === "Title") {
    filteredTasks.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sortBy === "DueDate") {
    filteredTasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }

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

      <h2>My Tasks</h2>

      <div>
        <label htmlFor="search">Search</label>
        <input
          id="search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <label htmlFor="statusFilter">Status</label>
        <select
          id="statusFilter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>

        <label htmlFor="priorityFilter">Priority</label>
        <select
          id="priorityFilter"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <label htmlFor="sortBy">Sort By</label>
        <select
          id="sortBy"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="Default">Default</option>
          <option value="Title">Title (A-Z)</option>
          <option value="DueDate">Due Date</option>
        </select>

        <button
          onClick={() => {
            setSearch("");
            setStatusFilter("All");
            setPriorityFilter("All");
            setSortBy("Default");
          }}
        >
          Clear Filters
        </button>
      </div>

      <p>Showing {filteredTasks.length} of {tasks.length} tasks</p>

      {tasks.length === 0 && <p>No tasks available.</p>}

      {tasks.length > 0 && filteredTasks.length === 0 && (
        <p>No matching tasks found.</p>
      )}

      {filteredTasks.map((task) => (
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

          <Link to={`/tasks/${task.id}`}>
            View Details
          </Link>

          <hr />
        </div>
      ))}
    </main>
  );
}

export default TasksPage;