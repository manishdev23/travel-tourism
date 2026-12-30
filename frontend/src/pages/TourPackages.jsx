
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/TourPackages.css';

const packages = [
  {
    id: 1,
    name: 'Goa Holiday Package',
    location: 'Goa, India',
    duration: '3 Days / 2 Nights',
    description: 'Enjoy beautiful beaches, water sports and exciting nightlife in Goa.',
    price: '7,500',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800'
  },
  {
    id: 2,
    name: 'Kerala Nature Package',
    location: 'Kerala, India',
    duration: '5 Days / 4 Nights',
    description: 'Explore green landscapes, peaceful backwaters and beautiful hill stations.',
    price: '12,000',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800'
  },
  {
    id: 3,
    name: 'Coorg Adventure Package',
    location: 'Coorg, Karnataka, India',
    duration: '3 Days / 2 Nights',
    description: 'Experience coffee plantations, waterfalls and exciting outdoor adventures.',
    price: '6,500',
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800'
  },
  {
    id: 4,
    name: 'Manali Snow Package',
    location: 'Manali, Himachal Pradesh, India',
    duration: '6 Days / 5 Nights',
    description: 'Discover snow-covered mountains, beautiful valleys and winter activities.',
    price: '15,000',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800'
  }
];

function TourPackages() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  return (
    <>
      <Navbar />

      <div className="packages-page">

        {/* Hero Section */}
        <section className="packages-hero">
          <div className="packages-hero-content">
            <span>TRAVEL • EXPLORE • ENJOY</span>

            <h1>Explore Our Tour Packages</h1>

            <p>
              Choose your perfect holiday package and create
              unforgettable travel memories.
            </p>

            {isLoggedIn && (
              <button
                className="packages-dashboard-btn"
                onClick={() => navigate('/dashboard')}
              >
                ← Back to Dashboard
              </button>
            )}
          </div>
        </section>

        {/* Packages Section */}
        <section className="packages-section">

          <div className="packages-heading">
            <span>OUR BEST OFFERS</span>
            <h2>Popular Tour Packages</h2>
            <p>Find the perfect trip for your next holiday.</p>
          </div>

          <div className="packages-grid">
            {packages.map((item) => (
              <div className="package-card" key={item.id}>

                <div className="package-image">
                  <img src={item.image} alt={item.name} />

                  <span className="package-duration">
                    {item.duration}
                  </span>
                </div>

                <div className="package-info">

                  <h3>{item.name}</h3>

                  <p>{item.description}</p>

                  <span className="starting-price">
                    Starting from
                  </span>

                  <h2>₹{item.price}</h2>

                  <span className="per-person">
                    per person
                  </span>

                  <Link
                    to={`/packages/${item.id}`}
                    className="package-view-btn"
                  >
                    View Package →
                  </Link>

                  {/* Google Nearby Hotels */}
                  <div className="package-google-links">

                    <a
                      href={`https://www.google.com/search?q=${encodeURIComponent('hotels near ' + item.location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="package-google-search"
                    >
                      <span>⌕</span> Find Nearby Hotels
                    </a>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('hotels near ' + item.location)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="package-google-map"
                    >
                      <span>📍</span> View Hotels on Google Maps
                    </a>

                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="packages-cta">
          <h2>Ready for Your Next Adventure?</h2>

          <p>
            Start planning your dream holiday with us today.
          </p>

          <Link
            to="/contact"
            className="packages-contact-btn"
          >
            Contact Us
          </Link>
        </section>

      </div>

      <Footer />
    </>
  );
}

export default TourPackages;
