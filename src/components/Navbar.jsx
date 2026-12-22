import { NavLink, Link } from "react-router-dom";
import { FaWaveSquare } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="brand-icon">
          <FaWaveSquare />
        </div>

        <div className="brand-text">
          <h2>Acoustic-AI</h2>
          <span>Edge Listener for Blind Corners</span>
        </div>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/features">Features</NavLink>
        <NavLink to="/hardware">Hardware</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/alerts">Alerts</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <Link to="/login" className="get-started-btn">
        Get Started
      </Link>
    </nav>
  );
}

export default Navbar;
