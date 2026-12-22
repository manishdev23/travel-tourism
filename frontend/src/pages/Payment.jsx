
import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from './PageLayout';

function Payment() {
    const booking = JSON.parse(localStorage.getItem('demoBooking') || 'null');

    return (
        <PageLayout title="Payment" description="Review your trip before payment.">
            {booking ? (
                <div className="booking-card">
                    <h2>Booking Summary</h2>
                    <p>Destination: {booking.destination}</p>
                    <p>Travel Date: {booking.travelDate}</p>
                    <p>Number of People: {booking.people}</p>
                    <p>Payment integration is not connected yet.</p>
                    <button type="button" disabled>
                        Payment Coming Soon
                    </button>
                </div>
            ) : (
                <>
                    <p>No booking details found.</p>
                    <Link to="/booking">Start a Booking</Link>
                </>
            )}
        </PageLayout>
    );
}

export default Payment;
