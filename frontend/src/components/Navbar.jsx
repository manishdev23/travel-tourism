
import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import '../assets/styles/Navbar.css';

function Navbar() {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">

      {/* Website Logo */}
      <Link to="/" className="navbar-logo">
        🌍 Travel & Tourism
      </Link>

      {/* Navigation Links - Visible Only Before Login */}
      {!isLoggedIn && (
        <div className="navbar-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/destinations">Destinations</NavLink>
          <NavLink to="/hotels">Hotels</NavLink>
          <NavLink to="/packages">Packages</NavLink>
          <NavLink to="/map">Travel Map</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      )}

      {/* Login, Register and Logout */}
      <div className="navbar-auth">
        {isLoggedIn ? (
          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              Register
            </Link>
          </>
        )}
      </div>

    </nav>
  );
}

export default Navbar;
