
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/About.css';

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">

        {/* Hero Section */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span>ABOUT OUR COMPANY</span>
            <h1>Discover the Story Behind Travel & Tourism</h1>
            <p>
              Explore beautiful destinations, discover amazing places
              and create unforgettable memories with us.
            </p>
          </div>
        </section>

        {/* Welcome Section */}
        <section className="about-welcome">
          <div className="about-welcome-image">
            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900"
              alt="Travelers exploring a destination"
            />
          </div>

          <div className="about-welcome-content">
            <span className="about-label">WHO WE ARE</span>
            <h2>Welcome to Travel & Tourism</h2>
            <p>
              Travel & Tourism helps people discover beautiful destinations,
              hotels, homestays and exciting tour packages.
            </p>
            <p>
              Whether you are planning a family holiday, an adventure trip
              or a relaxing weekend, our platform helps you explore
              travel options and plan your next journey.
            </p>

            <Link to="/destinations" className="about-btn">
              Explore Destinations →
            </Link>
          </div>
        </section>

        {/* Mission Section */}
        <section className="about-mission">
          <div className="mission-content">
            <span>OUR PURPOSE</span>
            <h2>Our Mission</h2>
            <p>
              Our mission is to make travel planning simple, convenient
              and enjoyable. We aim to help travelers find useful
              information and explore exciting travel opportunities.
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section className="about-services">
          <div className="about-section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Our Services</h2>
            <p>Everything you need to plan your next journey.</p>
          </div>

          <div className="about-service-grid">

            <div className="about-service-card">
              <div className="service-icon">📍</div>
              <h3>Tourist Destinations</h3>
              <p>
                Discover beautiful tourist destinations and explore
                interesting places.
              </p>
              <Link to="/destinations">Explore More →</Link>
            </div>

            <div className="about-service-card">
              <div className="service-icon">🏨</div>
              <h3>Hotels & Homestays</h3>
              <p>
                Find hotels and homestays for a comfortable
                and enjoyable stay.
              </p>
              <Link to="/hotels">Explore More →</Link>
            </div>

            <div className="about-service-card">
              <div className="service-icon">🌍</div>
              <h3>Tour Packages</h3>
              <p>
                Explore different holiday packages for your
                next travel adventure.
              </p>
              <Link to="/packages">Explore More →</Link>
            </div>

            <div className="about-service-card">
              <div className="service-icon">🎫</div>
              <h3>Online Booking</h3>
              <p>
                Access convenient online booking facilities
                for your travel plans.
              </p>
              <Link to="/contact">Get in Touch →</Link>
            </div>

          </div>
        </section>

        {/* Bottom CTA */}
        <section className="about-cta">
          <h2>Your Next Journey Starts Here!</h2>
          <p>Discover new places and make wonderful travel memories.</p>
          <Link to="/destinations" className="about-cta-btn">
            Start Exploring
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default About;
