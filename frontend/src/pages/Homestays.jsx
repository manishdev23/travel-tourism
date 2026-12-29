
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Homestays.css';

const homestays = [
  {
    id: 1,
    name: 'Coorg Nature Homestay',
    location: 'Coorg, Karnataka',
    price: '₹1,800',
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900',
    description: 'Relax in nature and enjoy peaceful surroundings with warm local hospitality.'
  },
  {
    id: 2,
    name: 'Mountain View Homestay',
    location: 'Manali, Himachal Pradesh',
    price: '₹2,200',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900',
    description: 'Enjoy beautiful mountain views and a comfortable stay close to nature.'
  },
  {
    id: 3,
    name: 'Backwater Homestay',
    location: 'Kerala',
    price: '₹2,000',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900',
    description: 'Experience Kerala hospitality with beautiful backwater scenery and relaxation.'
  }
];

function Homestays() {
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  return (
    <>
      <Navbar />

      <main className="homestays-page">

        {/* Hero Section */}
        <section className="homestays-hero">
          <div className="homestays-hero-content">
            <span>LOCAL HOSPITALITY • COMFORT • NATURE</span>

            <h1>Discover Your Perfect Homestay</h1>

            <p>
              Enjoy a comfortable stay, explore beautiful places
              and experience the warmth of local hospitality.
            </p>

            <div className="homestays-hero-buttons">
              <Link to="/destinations" className="homestays-explore-btn">
                Explore Destinations
              </Link>

              {isLoggedIn && (
                <Link to="/dashboard" className="homestays-dashboard-btn">
                  ← Back to Dashboard
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Homestays Section */}
        <section className="homestays-section">
          <div className="homestays-heading">
            <span>EXPLORE LOCAL STAYS</span>
            <h2>Popular Homestays</h2>
            <p>
              Choose a beautiful homestay and make your journey memorable.
            </p>
          </div>

          <div className="homestays-grid">
            {homestays.map((homestay) => (
              <div className="homestay-card" key={homestay.id}>

                <div className="homestay-image">
                  <img
                    src={homestay.image}
                    alt={homestay.name}
                    loading="lazy"
                  />
                </div>

                <div className="homestay-content">
                  <span className="homestay-location">
                    📍 {homestay.location}
                  </span>

                  <h3>{homestay.name}</h3>

                  <p>{homestay.description}</p>

                  <div className="homestay-bottom">
                    <div className="homestay-price">
                      <small>Starting from</small>
                      <h2>{homestay.price}</h2>
                      <span>per night</span>
                    </div>

                    <Link
                      to="/booking"
                      className="homestay-book-btn"
                    >
                      Book Homestay →
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="homestay-benefits">
          <div className="homestay-benefit">
            <span>🏡</span>
            <h3>Local Hospitality</h3>
            <p>Experience friendly service and traditional local culture.</p>
          </div>

          <div className="homestay-benefit">
            <span>🌿</span>
            <h3>Peaceful Locations</h3>
            <p>Enjoy relaxing stays surrounded by beautiful nature.</p>
          </div>

          <div className="homestay-benefit">
            <span>💰</span>
            <h3>Affordable Stays</h3>
            <p>Find comfortable accommodation at reasonable prices.</p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="homestays-cta">
          <h2>Experience the Joy of Homestays!</h2>
          <p>
            Discover local culture, enjoy nature and plan your next stay.
          </p>

          <Link to="/contact" className="homestays-cta-btn">
            Contact Us
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Homestays;
