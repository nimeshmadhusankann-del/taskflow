import {
  HashRouter,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";

import HomePage from "./pages/HomePage";
import TasksPage from "./pages/TasksPage";
import TaskDetailsPage from "./pages/TaskDetailsPage";

function App() {
  return (
    <HashRouter>
      <header>
        <h2>TaskFlow</h2>

        <nav>
          <NavLink to="/" end>Home</NavLink>
          {" | "}
          <NavLink to="/tasks">My Tasks</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/tasks/:id" element={<TaskDetailsPage />} />

        <Route
          path="*"
          element={<h1>404 - Page Not Found</h1>}
        />
      </Routes>
    </HashRouter>
  );
}

export default App;