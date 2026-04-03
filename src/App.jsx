import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import History from "./pages/History";
import "./index.css";

function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? "dark-mode" : "light-mode";
  }, [dark]);

  return (
    <div className="app-container">
      
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">Weather App 🌤️</div>

        <div className="nav-right">
          <Link to="/" className="nav-btn">Home</Link>
          <Link to="/history" className="nav-btn">History</Link>

          <button
            className="toggle-btn"
            onClick={() => setDark(!dark)}
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <span>© 2026 Weather Dashboard</span>
        <div>
          <a href="#">LinkedIn</a> | <a href="#">Twitter</a>
        </div>
      </footer>
    </div>
  );
}

export default App;