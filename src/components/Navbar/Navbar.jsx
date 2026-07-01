import "./Navbar.css";
import logo from "../../assets/Lawctopus-logo.webp";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">

        <div className="logo">
          <img src={logo} alt="Lawctopus Logo" />
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <a href="#overview" onClick={() => setMenuOpen(false)}>
              Overview
            </a>
          </li>

          <li>
            <a href="#curriculum" onClick={() => setMenuOpen(false)}>
              Curriculum
            </a>
          </li>

          <li>
            <a href="#faculty" onClick={() => setMenuOpen(false)}>
              Faculty
            </a>
          </li>

          <li>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>
              Pricing
            </a>
          </li>

          <li>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQ
            </a>
          </li>

          <li className="mobile-btn">
            <button className="enroll-btn">
              Enroll Now
            </button>
          </li>
        </ul>

        <button className="enroll-btn desktop-btn">
          Enroll Now
        </button>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;