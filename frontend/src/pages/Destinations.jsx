
import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/styles/Destinations.css';

const destinations = [
  {
    id: 1,
    name: 'Goa',
    location: 'Goa, India',
    price: '₹5,999',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
    description: 'Enjoy beautiful beaches, water sports and amazing sunsets.'
  },
  {
    id: 2,
    name: 'Manali',
    location: 'Himachal Pradesh, India',
    price: '₹8,999',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
    description: 'Experience snow-covered mountains and peaceful valleys.'
  },
  {
    id: 3,
    name: 'Mysore',
    location: 'Karnataka, India',
    price: '₹3,999',
    image: 'https://images.unsplash.com/photo-1600112356915-089abb8fc71a?w=800',
    description: 'Explore royal palaces, gardens and historical attractions.'
  },
  {
    id: 4,
    name: 'Kerala',
    location: 'Kerala, India',
    price: '₹6,999',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
    description: 'Discover backwaters, greenery and beautiful hill stations.'
  },
  {
    id: 5,
    name: 'Ooty',
    location: 'Tamil Nadu, India',
    price: '₹4,999',
    image: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800',
    description: 'Enjoy tea gardens, cool weather and mountain views.'
  },
  {
    id: 6,
    name: 'Ladakh',
    location: 'Ladakh, India',
    price: '₹12,999',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
    description: 'Explore breathtaking mountains and adventure routes.'
  }
];

function Destinations() {
  return (
    <div className="destinations-page">
      <nav className="destination-navbar">
        <Link to="/dashboard" className="destination-logo">
          ✈ Travel & Tourism
        </Link>

        <div className="destination-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/packages">Tour Packages</Link>
        </div>
      </nav>

      <header className="destination-header">
        <p>EXPLORE THE WORLD</p>
        <h1>Discover Amazing Destinations</h1>
        <span>
          Find beautiful places and plan your next unforgettable journey.
        </span>
      </header>

      <section className="destination-container">
        <div className="destination-grid">
          {destinations.map((destination) => (
            <div className="destination-card" key={destination.id}>
              <img
                src={destination.image}
                alt={destination.name}
              />

              <div className="destination-info">
                <h2>{destination.name}</h2>
                <p className="destination-location">
                  📍 {destination.location}
                </p>

                <p>{destination.description}</p>

                <div className="destination-bottom">
                  <div>
                    <small>Starting from</small>
                    <h3>{destination.price}</h3>
                  </div>

                  <Link
                    to={`/destinations/${destination.id}`}
                    className="destination-btn"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="destination-footer">
        <p>© 2026 Travel & Tourism. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Destinations;
