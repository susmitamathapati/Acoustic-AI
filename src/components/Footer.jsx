import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaWaveSquare,
  FaLocationDot,
} from "react-icons/fa6";

import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section footer-brand">
          <div className="footer-logo">
            <FaWaveSquare />

            <div>
              <h2>Acoustic-AI</h2>
              <span>Edge Listener for Blind Corners</span>
            </div>
          </div>

          <p>
            An AI-powered acoustic vehicle detection and warning system
            designed to improve safety at visually obstructed blind corners.
          </p>

          <div className="social-icons">
            <a href="https://github.com/Harshini-Medha" aria-label="GitHub">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/susmita-mathapati-7817b82a8/" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a href="mailto:acousticai@example.com" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/features">Features</Link>
            <Link to="/hardware">Hardware</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        {/* System */}
        <div className="footer-section">
          <h3>System</h3>

          <div className="footer-links">
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/live-detection">Live Detection</Link>
            <Link to="/settings">Email Settings</Link>
            <Link to="/detection-history">Detection History</Link>
            <Link to="/analytics">Analytics</Link>
          </div>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>

          <div className="footer-contact">
            <p>
              <FaEnvelope />
              acousticai@example.com
            </p>

            <p>
              <FaLocationDot />
              Bengaluru, Karnataka
            </p>
          </div>

          <div className="system-online">
            <span className="online-dot"></span>
            System Ready
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Acoustic-AI. All rights reserved.
        </p>

        <p className="footer-project-text">
          Edge AI • Acoustic Intelligence • Road Safety
        </p>
      </div>
    </footer>
  );
}

export default Footer;
