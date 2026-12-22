import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../assets/styles/Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard-page">

      {/* Navigation Bar */}
      <nav className="dashboard-navbar">
        <div className="dashboard-logo">
          <span>✈</span> Travel & Tourism
        </div>

        <div className="dashboard-nav-links">
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/homestays">Homestays</Link>
          <Link to="/packages">Tour Packages</Link>
          <Link to="/my-bookings">My Bookings</Link>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      {/* Welcome Section */}
      <section className="dashboard-hero">
        <div className="hero-content">
          <p className="hero-subtitle">EXPLORE THE WORLD WITH US</p>

          <h1>
            Welcome Back, <span>{user.name || 'Traveler'}!</span>
          </h1>

          <p>
            Discover beautiful destinations, book amazing hotels,
            and make unforgettable memories.
          </p>

          <Link to="/destinations" className="explore-btn">
            Explore Destinations
          </Link>
        </div>
      </section>

      {/* Dashboard Information */}
      <section className="dashboard-content">

        <div className="dashboard-heading">
          <h2>Your Travel Dashboard</h2>
          <p>Everything you need for your next journey.</p>
        </div>

        <div className="dashboard-cards">

          <Link to="/destinations" className="dashboard-card">
            <div className="card-icon">🌍</div>
            <h3>Destinations</h3>
            <p>Explore amazing places around the world.</p>
            <span>Explore Now →</span>
          </Link>

          <Link to="/hotels" className="dashboard-card">
            <div className="card-icon">🏨</div>
            <h3>Hotels</h3>
            <p>Find comfortable hotels for your stay.</p>
            <span>Find Hotels →</span>
          </Link>

          <Link to="/homestays" className="dashboard-card">
            <div className="card-icon">🏡</div>
            <h3>Homestays</h3>
            <p>Enjoy comfortable stays away from home.</p>
            <span>View Homestays →</span>
          </Link>

          <Link to="/packages" className="dashboard-card">
            <div className="card-icon">🧳</div>
            <h3>Tour Packages</h3>
            <p>Choose exciting travel packages.</p>
            <span>View Packages →</span>
          </Link>

          <Link to="/my-bookings" className="dashboard-card">
            <div className="card-icon">🎫</div>
            <h3>My Bookings</h3>
            <p>Check your travel booking details.</p>
            <span>View Bookings →</span>
          </Link>

          <Link to="/profile" className="dashboard-card">
            <div className="card-icon">👤</div>
            <h3>My Profile</h3>
            <p>View and manage your account.</p>
            <span>View Profile →</span>
          </Link>

        </div>
      </section>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>
          © 2026 Travel & Tourism. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Dashboard;