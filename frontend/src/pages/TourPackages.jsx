
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/TourPackages.css';

const packages = [
  {
    id: 1,
    name: 'Goa Holiday Package',
    duration: '3 Days / 2 Nights',
    price: '₹7,500',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
    description: 'Enjoy beautiful beaches, water sports and exciting nightlife in Goa.'
  },
  {
    id: 2,
    name: 'Kerala Nature Package',
    duration: '5 Days / 4 Nights',
    price: '₹12,000',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
    description: 'Explore green landscapes, peaceful backwaters and beautiful hill stations.'
  },
  {
    id: 3,
    name: 'Coorg Adventure Package',
    duration: '3 Days / 2 Nights',
    price: '₹6,500',
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
    description: 'Experience coffee plantations, waterfalls and exciting outdoor adventures.'
  },
  {
    id: 4,
    name: 'Manali Snow Package',
    duration: '6 Days / 5 Nights',
    price: '₹15,000',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
    description: 'Discover snow-covered mountains, beautiful valleys and winter activities.'
  }
];

function TourPackages() {
  return (
    <>
      <Navbar />

      <div className="packages-page">
        <section className="packages-hero">
          <div className="packages-hero-content">
            <span>TRAVEL • EXPLORE • ENJOY</span>
            <h1>Explore Our Tour Packages</h1>
            <p>
              Choose your perfect holiday package and create unforgettable
              travel memories.
            </p>
          </div>
        </section>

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
                  <span className="package-duration">{item.duration}</span>
                </div>

                <div className="package-content">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>

                  <div className="package-bottom">
                    <div className="package-price">
                      <small>Starting from</small>
                      <h2>{item.price}</h2>
                      <span>per person</span>
                    </div>

                    <Link
                      to={'/packages/' + item.id}
                      className="package-btn"
                    >
                      View Package →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="package-cta">
          <h2>Ready for Your Next Adventure?</h2>
          <p>Start planning your dream holiday with us today.</p>
          <Link to="/contact" className="cta-btn">Contact Us</Link>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default TourPackages;
