import { useNavigate } from "react-router-dom";

function Navbar({darkMode,toggleTheme}) {
  const navigate = useNavigate();

  // Get logged-in user
  const user = JSON.parse(localStorage.getItem("user"));

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully");

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2>Task Manager</h2>

      <div className="nav-right">

        <span>
          Welcome, {user ?.name }
        </span>
        <button onClick={toggleTheme}>
          {darkMode ?"☀️Light": "🌙 Dark"}
        </button>

        <button onClick={logout}>
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;