
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Hotels.css';

const hotels = [
  {
    id: '1',
    name: 'Ocean View Hotel',
    location: 'Goa, India',
    price: 2500,
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    description:
      'Enjoy a relaxing stay with beautiful views, modern rooms and excellent hospitality.',
    nearbyPlaces: 'tourist places near Goa'
  },
  {
    id: '2',
    name: 'Green Valley Resort',
    location: 'Coorg, Karnataka',
    price: 3500,
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800',
    description:
      'Experience a peaceful holiday surrounded by the beautiful green hills of Coorg.',
    nearbyPlaces: 'tourist places near Coorg Karnataka'
  },
  {
    id: '3',
    name: 'Lake View Hotel',
    location: 'Kerala, India',
    price: 3000,
    rating: '4.6',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
    description:
      'Relax in a comfortable hotel with scenic surroundings and excellent facilities.',
    nearbyPlaces: 'tourist places in Kerala'
  }
];

function Hotels() {
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  return (
    <>
      <Navbar />

      <main className="hotels-page">

        {/* =========================
            HERO SECTION
        ========================= */}

        <section className="hotels-hero">

          <div className="hotels-hero-content">

            <span>COMFORTABLE STAYS, MEMORABLE JOURNEYS</span>

            <h1>Discover Amazing Hotels</h1>

            <p>
              Find comfortable hotels and resorts for your perfect holiday.
              Enjoy relaxing stays at beautiful destinations.
            </p>

            <div className="hotels-hero-buttons">

              <a href="#hotel-list" className="hotels-hero-btn">
                Explore Hotels ↓
              </a>

              {isLoggedIn && (
                <button
                  type="button"
                  className="hotels-dashboard-btn"
                  onClick={() => navigate('/dashboard')}
                >
                  ← Back to Dashboard
                </button>
              )}

            </div>

          </div>

        </section>

        {/* =========================
            POPULAR HOTELS
        ========================= */}

        <section className="hotels-section" id="hotel-list">

          <div className="hotels-section-heading">

            <span>OUR ACCOMMODATIONS</span>

            <h2>Popular Hotels</h2>

            <p>
              Choose the perfect stay for your next journey.
            </p>

          </div>

          <div className="hotels-grid">

            {hotels.map((hotel) => (

              <div className="hotel-card" key={hotel.id}>

                {/* Hotel Image */}

                <div className="hotel-card-image">

                  <img
                    src={hotel.image}
                    alt={hotel.name}
                  />

                  <span className="hotel-rating">
                    ⭐ {hotel.rating} / 5
                  </span>

                </div>

                {/* Hotel Information */}

                <div className="hotel-card-content">

                  <h3>{hotel.name}</h3>

                  <p className="hotel-card-location">
                    📍 {hotel.location}
                  </p>

                  <p className="hotel-card-description">
                    {hotel.description}
                  </p>

                  {/* Price and Details Button */}

                  <div className="hotel-card-bottom">

                    <div className="hotel-card-price">

                      <strong>
                        ₹{hotel.price.toLocaleString('en-IN')}
                      </strong>

                      <span>/ night</span>

                    </div>

                    <Link
                      to={`/hotels/${hotel.id}`}
                      className="view-hotel-btn"
                    >
                      View Hotel →
                    </Link>

                  </div>

                  {/* Google Search and Maps */}

                  <div className="hotel-google-links">

                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent(
                        hotel.name + ' ' + hotel.location
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="google-search-btn"
                    >
                      🔎 Search on Google
                    </a>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        hotel.name + ' ' + hotel.location
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="google-map-btn"
                    >
                      📍 Find on Google Maps
                    </a>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        hotel.nearbyPlaces
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nearby-places-btn"
                    >
                      🗺️ Nearby Tourist Places
                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* =========================
            BOOKING CTA
        ========================= */}

        <section className="hotels-cta">

          <h2>Find Your Perfect Stay</h2>

          <p>
            Make your journey comfortable with our hotel recommendations.
          </p>

          <Link
            to="/booking"
            className="hotels-cta-btn"
          >
            Start Your Booking →
          </Link>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Hotels;
