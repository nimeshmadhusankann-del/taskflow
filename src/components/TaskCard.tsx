import { Link } from "react-router-dom";
import type { Task } from "../types/Task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

function TaskCard({
  task,
  onToggle,
  onEdit,
  onDelete,
}: TaskCardProps) {
  return (
    <article className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="task-badges">
        <span className={`badge priority-${task.priority.toLowerCase()}`}>
          {task.priority} Priority
        </span>

        <span className={`badge status-${task.status.toLowerCase()}`}>
          {task.status}
        </span>
      </div>

      <p>Due date: {task.dueDate}</p>

      <div className="task-actions">
        <button onClick={() => onToggle(task.id)}>
          {task.status === "Pending"
            ? "Mark as Completed"
            : "Mark as Pending"}
        </button>

        <button
          className="secondary-btn"
          onClick={() => onEdit(task.id)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>

        <Link to={`/tasks/${task.id}`}>
          View Details
        </Link>
      </div>
    </article>
  );
}

export default TaskCard;