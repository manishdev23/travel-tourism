
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Dashboard.css';

function Dashboard() {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    user = null;
  }

  const userName = user?.name || user?.fullName || user?.username || 'Traveler';

  const cards = [
    {
      icon: '🌍',
      title: 'Destinations',
      description: 'Explore beautiful places and discover new adventures.',
      link: '/destinations',
      button: 'Explore Now'
    },
    {
      icon: '🏨',
      title: 'Hotels',
      description: 'Find comfortable hotels for your perfect stay.',
      link: '/hotels',
      button: 'Find Hotels'
    },
    {
      icon: '🏡',
      title: 'Homestays',
      description: 'Enjoy peaceful and comfortable stays away from home.',
      link: '/homestays',
      button: 'View Homestays'
    },
    {
      icon: '🧳',
      title: 'Tour Packages',
      description: 'Choose exciting travel packages for your next trip.',
      link: '/packages',
      button: 'View Packages'
    },
    {
      icon: '🎫',
      title: 'My Bookings',
      description: 'View and manage your travel booking details.',
      link: '/my-bookings',
      button: 'View Bookings'
    },
    {
      icon: '👤',
      title: 'My Profile',
      description: 'View and update your personal account details.',
      link: '/profile',
      button: 'View Profile'
    }
  ];

  return (
    <>
      <Navbar />

      <main className="dashboard-page">

        <section className="dashboard-hero">
          <div className="dashboard-hero-content">
            <span className="dashboard-tag">
              ✈ EXPLORE THE WORLD WITH US
            </span>

            <h1>Welcome Back, {userName}!</h1>

            <p>
              Discover beautiful destinations, book amazing hotels,
              and make unforgettable travel memories.
            </p>

            <Link to="/destinations" className="dashboard-hero-btn">
              Explore Destinations →
            </Link>
          </div>
        </section>

        <section className="dashboard-content">
          <div className="dashboard-heading">
            <span>YOUR TRAVEL JOURNEY</span>
            <h2>Your Travel Dashboard</h2>
            <p>Everything you need for your next adventure.</p>
          </div>

          <div className="dashboard-grid">
            {cards.map((card) => (
              <div className="dashboard-card" key={card.title}>
                <div className="dashboard-card-icon">
                  {card.icon}
                </div>

                <h3>{card.title}</h3>
                <p>{card.description}</p>

                <Link to={card.link} className="dashboard-card-btn">
                  {card.button} →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-bottom-banner">
          <h2>Your Next Adventure Starts Here!</h2>

          <p>
            Explore new places, experience different cultures,
            and create memories that last forever.
          </p>

          <Link to="/packages" className="dashboard-banner-btn">
            Discover Tour Packages
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Dashboard;
