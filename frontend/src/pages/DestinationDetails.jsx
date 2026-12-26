
import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import '../assets/styles/DestinationDetails.css';

const destinations = [
  {
    id: 1,
    name: 'Goa',
    location: 'Goa, India',
    price: '₹5,999',
    duration: '3 Days / 2 Nights',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1400',
    description:
      'Goa is one of the most beautiful tourist destinations in India. Famous for its golden beaches, exciting water sports, Portuguese architecture and delicious seafood, Goa is a perfect destination for family holidays and adventure trips.',
    highlights: [
      'Beautiful beaches and sunset views',
      'Water sports and adventure activities',
      'Historic churches and forts',
      'Delicious Goan food',
      'Shopping and nightlife'
    ]
  },
  {
    id: 2,
    name: 'Manali',
    location: 'Himachal Pradesh, India',
    price: '₹8,999',
    duration: '4 Days / 3 Nights',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1400',
    description:
      'Manali is a beautiful hill station surrounded by mountains, forests and rivers. It is famous for its scenic landscapes, adventure activities and peaceful atmosphere.',
    highlights: [
      'Snow-covered mountains',
      'Solang Valley',
      'Adventure sports',
      'Beautiful valleys',
      'Mountain sightseeing'
    ]
  },
  {
    id: 3,
    name: 'Mysore',
    location: 'Karnataka, India',
    price: '₹3,999',
    duration: '2 Days / 1 Night',
    image: 'https://images.unsplash.com/photo-1600112356915-089abb8fc71a?w=1400',
    description:
      'Mysore is a historic city known for its royal heritage, magnificent Mysore Palace, beautiful gardens and cultural attractions.',
    highlights: [
      'Mysore Palace',
      'Brindavan Gardens',
      'Chamundi Hills',
      'St. Philomena Church',
      'Local shopping'
    ]
  },
  {
    id: 4,
    name: 'Kerala',
    location: 'Kerala, India',
    price: '₹6,999',
    duration: '3 Days / 2 Nights',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1400',
    description:
      'Kerala is famous for its beautiful backwaters, green landscapes, peaceful beaches and traditional culture.',
    highlights: [
      'Alleppey backwaters',
      'Munnar tea gardens',
      'Beautiful waterfalls',
      'Traditional Kerala food',
      'Nature sightseeing'
    ]
  },
  {
    id: 5,
    name: 'Ooty',
    location: 'Tamil Nadu, India',
    price: '₹4,999',
    duration: '3 Days / 2 Nights',
    image: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1400',
    description:
      'Ooty is a peaceful hill station famous for its tea gardens, cool climate, botanical gardens and scenic mountain views.',
    highlights: [
      'Botanical Garden',
      'Ooty Lake',
      'Tea plantations',
      'Toy train experience',
      'Mountain viewpoints'
    ]
  },
  {
    id: 6,
    name: 'Ladakh',
    location: 'Ladakh, India',
    price: '₹12,999',
    duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1400',
    description:
      'Ladakh is an amazing mountain destination known for its dramatic landscapes, beautiful lakes, monasteries and adventure experiences.',
    highlights: [
      'Pangong Lake',
      'Nubra Valley',
      'Mountain landscapes',
      'Buddhist monasteries',
      'Adventure journeys'
    ]
  }
];

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return (
      <div className="destination-not-found">
        <h1>Destination Not Found</h1>
        <p>Sorry, this destination is not available.</p>
        <Link to="/destinations">Back to Destinations</Link>
      </div>
    );
  }

  const handleBooking = () => {
    navigate('/booking', {
      state: {
        destinationId: destination.id,
        destinationName: destination.name,
        price: destination.price
      }
    });
  };

  return (
    <div className="destination-details-page">

      {/* Navbar */}
      <nav className="details-navbar">
        <Link to="/dashboard" className="details-logo">
          ✈ Travel & Tourism
        </Link>

        <div className="details-nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/packages">Packages</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="details-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url("${destination.image}")`
        }}
      >
        <div className="details-hero-content">
          <p>EXPLORE INDIA</p>
          <h1>{destination.name}</h1>
          <span>📍 {destination.location}</span>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="details-breadcrumb">
        <Link to="/">Home</Link>
        <span> / </span>
        <Link to="/destinations">Destinations</Link>
        <span> / {destination.name}</span>
      </div>

      {/* Main Content */}
      <section className="details-container">

        <div className="details-main">

          <div className="details-image">
            <img
              src={destination.image}
              alt={destination.name}
            />
          </div>

          <div className="details-description">
            <h2>About {destination.name}</h2>
            <p>{destination.description}</p>
          </div>

          <div className="details-highlights">
            <h2>Top Attractions & Highlights</h2>

            <div className="highlight-grid">
              {destination.highlights.map((highlight, index) => (
                <div className="highlight-item" key={index}>
                  <span>✓</span>
                  {highlight}
                </div>
              ))}
            </div>
          </div>

          <div className="details-extra">
            <h2>Why Visit {destination.name}?</h2>
            <p>
              Discover beautiful places, enjoy local experiences,
              explore popular attractions and create unforgettable
              memories with Travel & Tourism.
            </p>
          </div>

        </div>

        {/* Booking Card */}
        <aside className="details-booking-card">
          <p className="booking-label">TRAVEL PACKAGE</p>

          <h2>{destination.name}</h2>

          <div className="booking-price">
            <small>Starting from</small>
            <h1>{destination.price}</h1>
            <span>per person</span>
          </div>

          <div className="booking-information">
            <p>📍 <strong>Location:</strong> {destination.location}</p>
            <p>🗓️ <strong>Duration:</strong> {destination.duration}</p>
            <p>🌍 <strong>Experience:</strong> Sightseeing</p>
          </div>

          <button
            className="details-book-btn"
            onClick={handleBooking}
          >
            Book This Destination
          </button>

          <Link
            to="/destinations"
            className="back-destinations-btn"
          >
            ← Explore Other Destinations
          </Link>

          <p className="booking-note">
            Prices are sample prices and may change.
          </p>
        </aside>

      </section>

      {/* Footer */}
      <footer className="details-footer">
        <h3>Travel & Tourism</h3>
        <p>Explore the world. Create beautiful memories.</p>
        <p>© 2026 Travel & Tourism. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default DestinationDetails;
