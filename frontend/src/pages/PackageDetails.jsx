
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/PackageDetails.css';

const packages = [
  {
    id: '1',
    name: 'Goa Holiday Package',
    duration: '3 Days / 2 Nights',
    price: 7500,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200',
    description:
      'Enjoy beautiful beaches, sightseeing, water activities and delicious local food with our Goa holiday package.',
    highlights: [
      'Visit beautiful Goa beaches',
      'Explore famous tourist attractions',
      'Enjoy local Goan food',
      'Experience water activities',
      'Comfortable accommodation',
      'Memorable sightseeing experience'
    ]
  },
  {
    id: '2',
    name: 'Coorg Nature Package',
    duration: '2 Days / 1 Night',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=1200',
    description: 'Explore green hills, waterfalls and beautiful coffee plantations in Coorg.',
    highlights: [
      'Visit coffee plantations',
      'Explore waterfalls',
      'Enjoy nature sightseeing',
      'Comfortable accommodation'
    ]
  }
];

function PackageDetails() {
  const { id } = useParams();
  const selectedPackage = packages.find((item) => item.id === id);

  if (!selectedPackage) {
    return (
      <>
        <Navbar />
        <div className="package-not-found">
          <h2>Package Not Found</h2>
          <Link to="/packages">Back to Packages</Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="package-details-page">
        <section
          className="package-details-hero"
          style={{ backgroundImage: `url(${selectedPackage.image})` }}
        >
          <div className="package-details-overlay">
            <span className="package-label">TRAVEL PACKAGE</span>
            <h1>{selectedPackage.name}</h1>
            <p>{selectedPackage.duration}</p>
          </div>
        </section>

        <section className="package-details-container">
          <div className="package-details-content">
            <h2>Tour Package Details</h2>
            <p>{selectedPackage.description}</p>

            <div className="package-duration-box">
              <span>Duration</span>
              <h3>{selectedPackage.duration}</h3>
            </div>

            <h2>Package Highlights</h2>
            <div className="package-highlights">
              {selectedPackage.highlights.map((highlight, index) => (
                <div className="package-highlight" key={index}>
                  <span>✓</span>
                  {highlight}
                </div>
              ))}
            </div>

            <Link to="/packages" className="package-back-btn">
              ← Back to Packages
            </Link>
          </div>

          <aside className="package-booking-card">
            <span className="price-label">Package Price</span>
            <h2>₹{selectedPackage.price.toLocaleString('en-IN')}</h2>
            <p>Per Person</p>

            <hr />

            <div className="package-booking-info">
              <p>✓ {selectedPackage.duration}</p>
              <p>✓ Sightseeing included</p>
              <p>✓ Travel experience</p>
            </div>

            <Link
              to="/booking"
              state={{
                packageId: selectedPackage.id,
                packageName: selectedPackage.name,
                packagePrice: selectedPackage.price
              }}
              className="package-book-btn"
            >
              Book This Package →
            </Link>

            <small>Book your next memorable holiday!</small>
          </aside>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default PackageDetails;
