import { Link, useLocation } from "react-router-dom";

const Navbar = ({ toggleTheme, theme }) => {
  const location = useLocation();

  return (
    <div className="navbar">
      <h2 className="logo">Weather App 🌤️</h2>

      <div className="nav-right">
        <Link
          to="/"
          className={`nav-btn ${
            location.pathname === "/" ? "active-btn" : ""
          }`}
        >
          Home
        </Link>

        <Link
          to="/history"
          className={`nav-btn ${
            location.pathname === "/history" ? "active-btn" : ""
          }`}
        >
          History
        </Link>

        <button className="toggle-btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
};

export default Navbar;