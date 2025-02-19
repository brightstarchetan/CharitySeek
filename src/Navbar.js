import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/" className="title-text">CharitySeek</Link>
      </div>
      <div className="dropdown">
        <button
          className="dropbtn"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          ☰
        </button>
        {dropdownOpen && (
          <div className="dropdown-content">
            <Link to="/" onClick={() => setDropdownOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setDropdownOpen(false)}>About</Link>
            <Link to="/nonprofit" onClick={() => setDropdownOpen(false)}>Nonprofits</Link>
            <Link to="/volunteer" onClick={() => setDropdownOpen(false)}>Volunteer Oppurtunities</Link>
            <Link to="/Support" onClick={() => setDropdownOpen(false)}>Support Groups</Link>
            
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
