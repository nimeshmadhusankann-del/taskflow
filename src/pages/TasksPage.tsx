import { useEffect, useState } from "react";
import { getTasks } from "../services/taskService";
import { useTaskStore } from "../store/taskStore";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import TaskFilters from "../components/TaskFilters";
import type { FilterValues } from "../components/TaskFilters";

const defaultFilters: FilterValues = {
  search: "",
  status: "All",
  priority: "All",
  sortBy: "Default",
};

function TasksPage() {
  const tasks = useTaskStore((state) => state.tasks);
  const initialized = useTaskStore((state) => state.initialized);
  const setTasks = useTaskStore((state) => state.setTasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [filters, setFilters] = useState<FilterValues>(defaultFilters);

  const editingTask = tasks.find((task) => task.id === editingId);

  useEffect(() => {
    if (initialized) return;

    getTasks()
      .then(setTasks)
      .catch(() => setError("Failed to load tasks"));
  }, [initialized, setTasks]);

  const filteredTasks = tasks.filter((task) => {
    const query = filters.search.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query);

    const matchesStatus =
      filters.status === "All" || task.status === filters.status;

    const matchesPriority =
      filters.priority === "All" ||
      task.priority === filters.priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  if (filters.sortBy === "Title") {
    filteredTasks.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (filters.sortBy === "DueDate") {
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

      <TaskFilters
        filters={filters}
        onChange={setFilters}
        onClear={() => setFilters(defaultFilters)}
      />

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