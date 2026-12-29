import { useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import { useTaskStore } from "../store/taskStore";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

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

  function handleEdit(id: number) {
    setEditingId(id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: number) {
    if (window.confirm("Delete this task?")) {
      deleteTask(id);

      if (editingId === id) {
        setEditingId(null);
      }

      setMessage("Task deleted successfully!");
    }
  }

  if (error) return <p role="alert">{error}</p>;
  if (!initialized) return <p>Loading tasks...</p>;

  return (
    <main>
      <h1>My Tasks</h1>
      <p>Organize and manage your daily tasks.</p>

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

      <h2>Task List</h2>

      <div className="task-controls">
        <div className="filter-field">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-field">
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
        </div>

        <div className="filter-field">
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
        </div>

        <div className="filter-field">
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
        </div>

        <button
          className="secondary-btn"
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

      <div className="task-list">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </main>
  );
}

export default TasksPage;