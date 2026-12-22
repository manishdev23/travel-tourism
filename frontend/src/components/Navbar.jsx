
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../assets/styles/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">

      {/* Website Logo */}
      <Link to="/" className="navbar-logo">
        🌍 Travel & Tourism
      </Link>

      {/* Navigation Links */}
      <div className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/destinations">Destinations</NavLink>
        <NavLink to="/hotels">Hotels</NavLink>
        <NavLink to="/packages">Packages</NavLink>
        <NavLink to="/map">Travel Map</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      {/* Login and Register Buttons */}
      <div className="navbar-auth">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          Register
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
