
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Destinations.css';

function Destinations() {
  const isLoggedIn = Boolean(localStorage.getItem('token'));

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

  return (
    <div className="destinations-page">
      <Navbar />

      <section className="destination-hero">
        <div className="destination-hero-content">

          <span className="hero-tag">EXPLORE THE WORLD</span>

          <h1>Discover Amazing Destinations</h1>

          <p>
            Find beautiful places and plan your next
            unforgettable journey.
          </p>

          <a href="#destination-list" className="explore-btn">
            Explore Destinations
          </a>

          {/* Back to Dashboard - Only After Login */}
          {isLoggedIn && (
            <div>
              <Link
                to="/dashboard"
                className="back-dashboard-btn"
              >
                ← Back to Dashboard
              </Link>
            </div>
          )}

        </div>
      </section>

      <section className="destination-section" id="destination-list">

        <div className="destination-heading">
          <span>YOUR NEXT ADVENTURE</span>

          <h2>Popular Destinations</h2>

          <p>
            Discover amazing places, explore new cultures
            and create unforgettable memories.
          </p>
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <div className="destination-card" key={destination.id}>

              <div className="destination-image">
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                />

                <span className="destination-price">
                  From {destination.price}
                </span>
              </div>

              <div className="destination-content">

                <h3>{destination.name}</h3>

                <p className="destination-location">
                  <span>📍</span> {destination.location}
                </p>

                <p className="destination-description">
                  {destination.description}
                </p>

                <div className="destination-card-footer">
                  <strong>{destination.price}</strong>

                  <Link
                    to={'/destinations/' + destination.id}
                    className="details-btn"
                  >
                    View Details <span>→</span>
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="destination-cta">
        <h2>Your Dream Trip Starts Here!</h2>

        <p>
          Find your favourite destination and start planning
          your next adventure today.
        </p>

        <Link to="/places-search" className="cta-btn">
          Search Tourist Places
        </Link>
      </section>

      <Footer />
    </div>
  );
}

export default Destinations;
