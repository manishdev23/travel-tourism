
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/MyBookings.css';

const bookings = [
  {
    id: 1,
    destination: 'Coorg',
    travelDate: '2026-12-16',
    people: 1,
    status: 'Demo Booking',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900'
  }
];

function MyBookings() {
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  return (
    <>
      <Navbar />

      <main className="mybookings-page">

        {/* Hero Section */}
        <section className="mybookings-hero">
          <div className="mybookings-hero-content">
            <span>YOUR JOURNEY • YOUR MEMORIES</span>
            <h1>My Bookings</h1>
            <p>
              View and manage your travel booking information
              all in one place.
            </p>

            <div className="mybookings-hero-buttons">
              <Link to="/destinations" className="mybookings-explore-btn">
                Explore Destinations
              </Link>

              {isLoggedIn && (
                <Link to="/dashboard" className="mybookings-dashboard-btn">
                  ← Back to Dashboard
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Booking Section */}
        <section className="mybookings-section">
          <div className="mybookings-heading">
            <span>TRAVEL INFORMATION</span>
            <h2>Your Travel Bookings</h2>
            <p>Check the details of your planned trips.</p>
          </div>

          {bookings.length > 0 ? (
            <div className="mybookings-grid">
              {bookings.map((booking) => (
                <div className="mybooking-card" key={booking.id}>

                  <div className="mybooking-image">
                    <img
                      src={booking.image}
                      alt={booking.destination}
                    />
                    <span className="mybooking-status">
                      {booking.status}
                    </span>
                  </div>

                  <div className="mybooking-content">
                    <h3>{booking.destination}</h3>

                    <div className="mybooking-detail">
                      <span>📅 Travel Date</span>
                      <strong>{booking.travelDate}</strong>
                    </div>

                    <div className="mybooking-detail">
                      <span>👥 Number of People</span>
                      <strong>{booking.people}</strong>
                    </div>

                    <div className="mybooking-detail">
                      <span>📌 Booking Status</span>
                      <strong>{booking.status}</strong>
                    </div>

                    <Link
                      to="/booking"
                      className="mybooking-view-btn"
                    >
                      View Booking Details →
                    </Link>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="no-bookings">
              <span>🧳</span>
              <h3>No Bookings Found</h3>
              <p>You have not made any travel bookings yet.</p>
              <Link to="/destinations" className="mybooking-view-btn">
                Explore Destinations
              </Link>
            </div>
          )}
        </section>

        {/* CTA Section */}
        <section className="mybookings-cta">
          <h2>Your Next Adventure Awaits!</h2>
          <p>Discover amazing destinations and plan your next trip.</p>
          <Link to="/destinations" className="mybookings-cta-btn">
            Start Exploring
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default MyBookings;
