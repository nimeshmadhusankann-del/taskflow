import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function HomePage() {
  const token = useAuthStore((state) => state.token);

  return (
    <main className="home-page">
      <section className="home-hero">
        <h1>Stay organized with TaskFlow.</h1>

        <p>
          Manage your daily tasks, set priorities and
          track your progress in one place.
        </p>

        <div className="hero-actions">
          <Link
            className="hero-button"
            to={token ? "/dashboard" : "/login"}
          >
            {token ? "Open Dashboard" : "Get Started"}
          </Link>

          {token && (
            <Link className="hero-link" to="/tasks">
              My Tasks
            </Link>
          )}
        </div>
      </section>

      <section className="feature-grid">
        <article className="feature-card">
          <h2>Manage Tasks</h2>
          <p>Create, edit and organize your daily tasks.</p>
        </article>

        <article className="feature-card">
          <h2>Set Priorities</h2>
          <p>Focus on your most important responsibilities.</p>
        </article>

        <article className="feature-card">
          <h2>Track Progress</h2>
          <p>Monitor completed and pending tasks.</p>
        </article>
      </section>
    </main>
  );
}

export default HomePage;