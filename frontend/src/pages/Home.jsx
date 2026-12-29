
import React from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import '../assets/styles/Home.css';

function Home() {
  const destinations = [
    {
      id: 3,
      name: 'Mysore Palace',
      location: 'Mysuru, Karnataka',
      image: 'https://images.unsplash.com/photo-1600112356915-0897c9fca1c5?w=600',
      description: 'Explore the beautiful royal palace and rich heritage of Mysuru.'
    },
    {
      id: 4,
      name: 'Coorg',
      location: 'Kodagu, Karnataka',
      image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=600',
      description: 'Enjoy beautiful green hills, coffee plantations and waterfalls.'
    },
    {
      id: 5,
      name: 'Gokarna',
      location: 'Uttara Kannada, Karnataka',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
      description: 'Discover peaceful beaches and beautiful coastal views.'
    }
  ];

  return (
    <div className="home-page">

      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <h1>Explore the Beauty of India</h1>

          <p>
            Discover amazing destinations, hotels,
            homestays and tour packages.
          </p>

          <div className="hero-buttons">

            <Link to="/destinations" className="primary-btn">
              Explore Destinations
            </Link>

            <Link to="/map" className="secondary-btn">
              📍 Start Your Travel
            </Link>

          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">

        <h2>Welcome to Travel & Tourism</h2>

        <p>
          Plan your perfect trip with our Travel and Tourism
          Booking Platform. Discover beautiful places, find
          comfortable hotels and book exciting tour packages.
        </p>

      </section>

      {/* Popular Destinations */}
      <section className="popular-section">

        <h2>Popular Destinations</h2>

        <p className="section-description">
          Explore some of the most beautiful places in Karnataka.
        </p>

        <div className="destination-container">

          {destinations.map((destination) => (

            <div className="destination-card" key={destination.id}>

              <img
                src={destination.image}
                alt={destination.name}
              />

              <div className="destination-info">

                <h3>{destination.name}</h3>

                <p className="destination-location">
                  📍 {destination.location}
                </p>

                <p>{destination.description}</p>

                <Link
                  to={"/destinations/" + destination.id}
                  className="view-details-btn"
                >
                  View Details
                </Link>

              </div>

            </div>

          ))}

        </div>

        <Link
          to="/destinations"
          className="all-destinations-btn"
        >
          View All Destinations
        </Link>

      </section>

      {/* Start Your Journey */}
      <section className="journey-section">

        <h2>Start Your Journey</h2>

        <p>
          Find your current location, select your destination
          and explore your travelling route on an interactive map.
        </p>

        <Link to="/map" className="map-btn">
          🗺️ Explore Travel Map
        </Link>

      </section>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Home;
