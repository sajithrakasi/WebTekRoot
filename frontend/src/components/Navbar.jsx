
import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const handleNavigation = (section) => {
    if (location.pathname === section) {
      const sectionName = section === "/" ? "home" : section.slice(1);

      document.getElementById(sectionName)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="logo"
        onClick={() => handleNavigation("/")}
      >
        WebTek<span>Root</span>
      </Link>

      <div className="nav-links">
        <Link to="/" onClick={() => handleNavigation("/")}>Home</Link>
        <Link to="/services" onClick={() => handleNavigation("/services")}>Services</Link>
        <Link to="/portfolio" onClick={() => handleNavigation("/portfolio")}>Portfolio</Link>
        <Link to="/pricing" onClick={() => handleNavigation("/pricing")}>Pricing</Link>
      </div>

      <Link
        to="/contact"
        className="nav-button"
        onClick={() => handleNavigation("/contact")}
      >
        Let's Talk →
      </Link>
    </nav>
  );
}

export default Navbar;
