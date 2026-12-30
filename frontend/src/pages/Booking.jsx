
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Booking.css';

function Booking() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedHotel = location.state || null;
  const isHotelBooking = Boolean(selectedHotel?.hotelName);

  const [isChecking, setIsChecking] = useState(true);

  const [formData, setFormData] = useState({
    destination: selectedHotel?.hotelName || '',
    travelDate: '',
    people: 1
  });

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login', {
        replace: true,
        state: { from: '/booking' }
      });
    } else {
      setIsChecking(false);
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.travelDate) {
      alert('Please select your travel date.');
      return;
    }

    navigate('/payment', {
      state: {
        booking: {
          ...formData,
          bookingType: isHotelBooking ? 'Hotel Booking' : 'Trip Booking',
          hotelId: selectedHotel?.hotelId || null,
          hotelName: selectedHotel?.hotelName || null,
          hotelPrice: selectedHotel?.hotelPrice || null
        }
      }
    });
  };

  if (isChecking) {
    return <div className="booking-loading">Checking login...</div>;
  }

  return (
    <>
      <Navbar />

      <div className="booking-page">
        <section className="booking-hero">
          <span>PLAN YOUR HOLIDAY</span>
          <h1>{isHotelBooking ? 'Book Your Hotel' : 'Book Your Trip'}</h1>
          <p>Enter your travel information and plan your perfect holiday.</p>
        </section>

        <section className="booking-container">
          <div className="booking-card">
            <h2>
              {isHotelBooking ? 'Hotel Reservation' : 'Plan Your Journey'}
            </h2>

            <p className="booking-subtitle">
              {isHotelBooking
                ? 'Complete your details to reserve your hotel.'
                : 'Enter your travel details to continue.'}
            </p>

            <form onSubmit={handleSubmit}>
              <div className="booking-field">
                <label>
                  {isHotelBooking ? 'Selected Hotel' : 'Choose Destination'}
                </label>

                {isHotelBooking ? (
                  <input
                    type="text"
                    value={selectedHotel.hotelName}
                    readOnly
                  />
                ) : (
                  <select
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select destination</option>
                    <option value="Goa">Goa</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Coorg">Coorg</option>
                    <option value="Manali">Manali</option>
                    <option value="Kashmir">Kashmir</option>
                  </select>
                )}
              </div>

              {isHotelBooking && (
                <div className="booking-field">
                  <label>Hotel Price</label>
                  <input
                    type="text"
                    value={'₹' + selectedHotel.hotelPrice + ' / night'}
                    readOnly
                  />
                </div>
              )}

              <div className="booking-field">
                <label>Travel Date</label>
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="booking-field">
                <label>Number of People</label>
                <input
                  type="number"
                  name="people"
                  value={formData.people}
                  onChange={handleChange}
                  min="1"
                  max="20"
                  required
                />
              </div>

              <button type="submit" className="booking-submit-btn">
                Continue to Payment →
              </button>
            </form>

            <Link to={isHotelBooking ? '/hotels' : '/destinations'} className="booking-back-link">
              ← Back
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Booking;
