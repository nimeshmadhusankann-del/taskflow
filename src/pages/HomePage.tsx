import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main>
      <h1>Welcome to TaskFlow</h1>
      <p>Organize your tasks and stay productive.</p>

      <Link to="/tasks">View My Tasks</Link>
    </main>
  );
}

export default HomePage;