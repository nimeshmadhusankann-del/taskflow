import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStore {
  token: string | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,

      login: (email, password) => {
        if (
          email.trim().toLowerCase() === "demo@taskflow.com" &&
          password === "demo123"
        ) {
          set({ token: "taskflow-demo-token" });
          return true;
        }

        return false;
      },

      logout: () => set({ token: null }),
    }),
    {
      name: "taskflow-auth",
      partialize: (state) => ({
        token: state.token,
      }),
    }
  )
);