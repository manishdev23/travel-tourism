
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Payment.css';

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get booking information from Booking page
  const booking = location.state?.booking;

  // Show a message if booking information is missing
  if (!booking) {
    return (
      <>
        <Navbar />
        <div className="payment-page">
          <div className="payment-container">
            <h2>No Booking Information Found</h2>
            <p>Please book your trip before proceeding to payment.</p>
            <Link to="/booking" className="payment-btn">
              Go to Booking
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleBack = () => {
    navigate('/booking');
  };

  return (
    <>
      <Navbar />

      <main className="payment-page">
        <div className="payment-container">

          <div className="payment-header">
            <span className="payment-icon">💳</span>
            <h1>Complete Your Booking</h1>
            <p>Review your trip details before proceeding to payment.</p>
          </div>

          <div className="payment-card">

            <div className="payment-card-heading">
              <h2>Booking Summary</h2>
              <span className="booking-status">Pending Payment</span>
            </div>

            <div className="payment-details">

              <div className="payment-detail-row">
                <span>🌍 Destination</span>
                <strong>{booking.destination}</strong>
              </div>

              <div className="payment-detail-row">
                <span>📅 Travel Date</span>
                <strong>{booking.travelDate}</strong>
              </div>

              <div className="payment-detail-row">
                <span>👥 Number of People</span>
                <strong>{booking.people}</strong>
              </div>

            </div>

            <div className="payment-notice">
              <span className="notice-icon">ℹ️</span>
              <div>
                <h3>Payment Coming Soon</h3>
                <p>
                  Payment integration is not connected yet.
                  Online payment will be available soon.
                </p>
              </div>
            </div>

            <div className="payment-actions">
              <button
                type="button"
                className="back-booking-btn"
                onClick={handleBack}
              >
                ← Edit Booking
              </button>

              <button
                type="button"
                className="coming-soon-btn"
                disabled
              >
                Payment Coming Soon
              </button>
            </div>

          </div>

          <p className="payment-security">
            🔒 Your booking details are displayed for review.
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Payment;
