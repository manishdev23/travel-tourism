
import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/styles/Home.css';

function Home() {
  const destinations = [
    {
      name: 'Mysore Palace',
      location: 'Mysuru, Karnataka',
      image: 'https://images.unsplash.com/photo-1600112356915-0897c9fca1c5?w=600'
    },
    {
      name: 'Coorg',
      location: 'Kodagu, Karnataka',
      image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=600'
    },
    {
      name: 'Gokarna',
      location: 'Uttara Kannada, Karnataka',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600'
    }
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <h1>Explore the Beauty of India</h1>

          <p>
            Discover amazing destinations, hotels,
            homestays and tour packages.
          </p>

          <Link to="/destinations" className="home-btn">
            Explore Destinations
          </Link>

          <Link to="/map" className="map-btn">
            📍 Start Your Travel
          </Link>

        </div>
      </section>

      {/* About Section */}
      <section className="home-about">

        <h2>Welcome to Travel & Tourism</h2>

        <p>
          Plan your perfect trip with our Travel and Tourism
          Booking Platform. Discover beautiful places, find
          comfortable hotels and book exciting tour packages.
        </p>

      </section>

      {/* Popular Destinations */}
      <section className="destination-section">

        <h2>Popular Destinations</h2>

        <div className="destination-grid">

          {destinations.map((place) => (

            <div className="destination-card" key={place.name}>

              <img
                src={place.image}
                alt={place.name}
              />

              <div className="destination-info">

                <h3>{place.name}</h3>

                <p>{place.location}</p>

                <Link
                  to="/destinations"
                  className="view-btn"
                >
                  View Details
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Interactive Map Section */}
      <section className="home-map-section">

        <h2>Start Your Journey</h2>

        <p>
          Find your current location, select your destination
          and explore your travelling route on an interactive map.
        </p>

        <Link to="/map" className="map-btn">
          🗺️ Explore Travel Map
        </Link>

      </section>

    </div>
  );
}

export default Home;
