import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Function to handle scroll/redirect to section
  const handleScrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      // Redirect to home first, then scroll after short delay
      navigate("/");
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 500);
    } else {
      // Already on homepage, just scroll
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMenuOpen(false);
  };

  return (
    <nav>
      {/* Left Logo */}
      <img
        src="static/Logo/gdg logo.svg"
        alt="GDG Mathura Logo"
        className="logo left-logo"
      />

      {/* Center Logo */}
      <div className="nav-center">
        <img
          src="static/Logo/gdg (1).gif"
          alt="GDG Center Logo"
          className="center-logo"
        />
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        </li>
        <li>
          <button className="link-btn" onClick={() => handleScrollToSection("events")}>
            Events
          </button>
        </li>
        <li>
          <button className="link-btn" onClick={() => handleScrollToSection("about")}>
            About Us
          </button>
        </li>
        <li>
          <Link to="/teams/eventgallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </Link>
        </li>
      </ul>

      {/* Hamburger Button */}
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;
