import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const token = useAuthStore((state) => state.token);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (login(email, password)) {
      navigate("/tasks", { replace: true });
    } else {
      setError("Invalid email or password.");
    }
  }

  if (token) return <Navigate to="/tasks" replace />;

  return (
    <main>
      <h1>Login to TaskFlow</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button
          type="submit"
          disabled={!email.trim() || !password}
        >
          Login
        </button>
      </form>

      <p>Demo email: demo@taskflow.com</p>
      <p>Demo password: demo123</p>
    </main>
  );
}

export default LoginPage;