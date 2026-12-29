
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Map.css';

function Map() {
  const [search, setSearch] = useState('Tourist attractions in Karnataka, India');
  const [location, setLocation] = useState('Tourist attractions in Karnataka, India');

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      setLocation(search.trim());
    }
  };

  const popularPlaces = [
    'Mysore Palace, Karnataka',
    'Coorg, Karnataka',
    'Gokarna, Karnataka',
    'Hampi, Karnataka',
    'Jog Falls, Karnataka',
    'Chikmagalur, Karnataka'
  ];

  const selectPlace = (place) => {
    setSearch(place);
    setLocation(place);
  };

  return (
    <>
      <Navbar />

      <main className="travel-map-page">

        {/* Hero Section */}
        <section className="map-hero">
          <div className="map-hero-content">
            <span>DISCOVER • EXPLORE • TRAVEL</span>
            <h1>Explore Places on the Map</h1>
            <p>
              Discover beautiful tourist destinations and plan
              your next adventure with our travel map.
            </p>
          </div>
        </section>

        {/* Map Section */}
        <section className="map-section">

          <div className="map-heading">
            <span>EXPLORE DESTINATIONS</span>
            <h2>Travel Destinations Map</h2>
            <p>Search for a place and explore it on Google Maps.</p>
          </div>

          {/* Search */}
          <form className="map-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations or locations..."
              aria-label="Search destinations"
            />

            <button type="submit">🔍 Search</button>
          </form>

          {/* Popular Places */}
          <div className="popular-places">
            <h3>Popular Places in Karnataka</h3>

            <div className="place-buttons">
              {popularPlaces.map((place) => (
                <button
                  type="button"
                  key={place}
                  onClick={() => selectPlace(place)}
                  className="place-chip"
                >
                  📍 {place}
                </button>
              ))}
            </div>
          </div>

          {/* Google Map */}
          <div className="map-container">
            <div className="map-title">
              <h3>📍 {location}</h3>
              <a
                href={
                  'https://www.google.com/maps/search/?api=1&query=' +
                  encodeURIComponent(location)
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps ↗
              </a>
            </div>

            <iframe
              title="Travel destinations map"
              src={
                'https://www.google.com/maps?q=' +
                encodeURIComponent(location) +
                '&output=embed'
              }
              width="100%"
              height="480"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Dashboard Button */}
          <div className="map-back">
            <Link to="/dashboard" className="map-back-btn">
              ← Back to Dashboard
            </Link>
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
}

export default Map;
