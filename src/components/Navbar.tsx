import { Link, NavLink } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function Navbar() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  return (
    <header>
      <Link to="/" className="brand">
        TaskFlow
      </Link>

      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/tasks">My Tasks</NavLink>

        {token ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
    </header>
  );
}

export default Navbar;