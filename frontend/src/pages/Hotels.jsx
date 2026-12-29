
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Hotels.css';

const hotels = [
  {
    id: 1,
    name: 'Ocean View Hotel',
    location: 'Goa',
    price: '₹2,500',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900',
    description: 'Enjoy a relaxing stay with beautiful ocean views and modern facilities.'
  },
  {
    id: 2,
    name: 'Green Valley Resort',
    location: 'Coorg',
    price: '₹3,500',
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900',
    description: 'Experience peaceful surroundings and beautiful green landscapes.'
  },
  {
    id: 3,
    name: 'Lake View Hotel',
    location: 'Kerala',
    price: '₹3,000',
    rating: '4.6',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900',
    description: 'Stay comfortably and enjoy scenic views during your Kerala trip.'
  }
];

function Hotels() {
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  return (
    <>
      <Navbar />

      <main className="hotels-page">

        {/* Hero Section */}
        <section className="hotels-hero">
          <div className="hotels-hero-content">
            <span>COMFORT • LUXURY • RELAXATION</span>

            <h1>Find Your Perfect Stay</h1>

            <p>
              Discover comfortable hotels and beautiful resorts
              for a memorable travel experience.
            </p>

            <div className="hotels-hero-buttons">
              <Link to="/destinations" className="explore-hotels-btn">
                Explore Destinations
              </Link>

              {isLoggedIn && (
                <Link to="/dashboard" className="back-dashboard-btn">
                  ← Back to Dashboard
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Hotels Section */}
        <section className="hotels-section">
          <div className="hotels-heading">
            <span>EXPLORE ACCOMMODATIONS</span>
            <h2>Popular Hotels & Resorts</h2>
            <p>Choose the perfect place to relax during your journey.</p>
          </div>

          <div className="hotels-grid">
            {hotels.map((hotel) => (
              <div className="hotel-card" key={hotel.id}>

                <div className="hotel-image">
                  <img src={hotel.image} alt={hotel.name} />

                  <span className="hotel-rating">
                    ★ {hotel.rating}
                  </span>
                </div>

                <div className="hotel-content">
                  <span className="hotel-location">
                    📍 {hotel.location}
                  </span>

                  <h3>{hotel.name}</h3>

                  <p>{hotel.description}</p>

                  <div className="hotel-bottom">
                    <div className="hotel-price">
                      <small>Starting from</small>
                      <h2>{hotel.price}</h2>
                      <span>per night</span>
                    </div>

                    <Link
                      to={'/hotels/' + hotel.id}
                      className="hotel-btn"
                    >
                      View Hotel →
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="hotel-benefits">
          <div className="hotel-benefit">
            <span>🏨</span>
            <h3>Comfortable Stays</h3>
            <p>Explore accommodation options for your trip.</p>
          </div>

          <div className="hotel-benefit">
            <span>📍</span>
            <h3>Great Locations</h3>
            <p>Discover hotels in beautiful travel destinations.</p>
          </div>

          <div className="hotel-benefit">
            <span>💰</span>
            <h3>Budget Options</h3>
            <p>Compare different stays and prices.</p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="hotels-cta">
          <h2>Plan Your Perfect Stay!</h2>
          <p>Find your favorite destination and start your journey.</p>

          <Link to="/contact" className="hotels-cta-btn">
            Contact Us
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Hotels;
