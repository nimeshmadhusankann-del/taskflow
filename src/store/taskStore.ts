import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Task } from "../types/Task";

interface TaskStore {
  tasks: Task[];
  initialized: boolean;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Omit<Task, "id">) => void;
  updateTask: (id: number, changes: Partial<Omit<Task, "id">>) => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],
      initialized: false,

      setTasks: (tasks) =>
        set((state) =>
          state.initialized
            ? state
            : { tasks, initialized: true }
        ),

      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, { ...task, id: Date.now() }],
        })),

      updateTask: (id, changes) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...changes } : task
          ),
        })),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status:
                    task.status === "Pending"
                      ? "Completed"
                      : "Pending",
                }
              : task
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
    }),
    {
      name: "taskflow-storage",
      partialize: (state) => ({
        tasks: state.tasks,
        initialized: state.initialized,
      }),
    }
  )
);