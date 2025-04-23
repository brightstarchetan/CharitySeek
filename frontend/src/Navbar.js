import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar navbar-dark bg-dark fixed-top d-flex justify-content-between align-items-center px-3">
      <div className="navbar-brand fs-4 fw-bold">
        <Link to="/" className="text-white text-decoration-none">
          CharitySeek
        </Link>
      </div>
      <div className="dropdown" ref={dropdownRef}>
        <button
          className="btn btn-dark border-0 fs-4"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          ☰
        </button>
        {dropdownOpen && (
          <div
            className="dropdown-menu dropdown-menu-end show position-absolute mt-1"
            style={{ minWidth: "120px", right: 0 }}
          >
            <Link
              to="/"
              className="dropdown-item"
              onClick={() => setDropdownOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/nonprofit"
              className="dropdown-item"
              onClick={() => setDropdownOpen(false)}
            >
              Nonprofits
            </Link>
            <Link
              to="/volunteer"
              className="dropdown-item"
              onClick={() => setDropdownOpen(false)}
            >
              Volunteer Opportunities
            </Link>
            <Link
              to="/foodbank"
              className="dropdown-item"
              onClick={() => setDropdownOpen(false)}
            >
              Food Banks
            </Link>
            <Link
              to="/search"
              className="dropdown-item"
              onClick={() => setDropdownOpen(false)}
            >
              Search
            </Link>
            <Link
              to="/about"
              className="dropdown-item"
              onClick={() => setDropdownOpen(false)}
            >
              About
            </Link>
            <Link
              to="/charts"
              className="dropdown-item"
              onClick={() => setDropdownOpen(false)}
            >
              Visualizations
            </Link>
            <Link
              to="/providercharts"
              className="dropdown-item"
              onClick={() => setDropdownOpen(false)}
            >
              Provider Visualizations
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
