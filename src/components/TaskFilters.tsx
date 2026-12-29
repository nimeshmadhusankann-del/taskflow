export interface FilterValues {
  search: string;
  status: string;
  priority: string;
  sortBy: string;
}

interface TaskFiltersProps {
  filters: FilterValues;
  onChange: (filters: FilterValues) => void;
  onClear: () => void;
}

function TaskFilters({
  filters,
  onChange,
  onClear,
}: TaskFiltersProps) {
  return (
    <div className="task-controls">
      <div className="filter-field">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) =>
            onChange({ ...filters, search: e.target.value })
          }
        />
      </div>

      <div className="filter-field">
        <label htmlFor="statusFilter">Status</label>
        <select
          id="statusFilter"
          value={filters.status}
          onChange={(e) =>
            onChange({ ...filters, status: e.target.value })
          }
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
          value={filters.priority}
          onChange={(e) =>
            onChange({ ...filters, priority: e.target.value })
          }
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
          value={filters.sortBy}
          onChange={(e) =>
            onChange({ ...filters, sortBy: e.target.value })
          }
        >
          <option value="Default">Default</option>
          <option value="Title">Title (A-Z)</option>
          <option value="DueDate">Due Date</option>
        </select>
      </div>

      <button className="secondary-btn" onClick={onClear}>
        Clear Filters
      </button>
    </div>
  );
}

export default TaskFilters;