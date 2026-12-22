
import React from 'react';
import PageLayout from './PageLayout';

function MyBookings() {
    const booking = JSON.parse(
        localStorage.getItem('demoBooking') || 'null'
    );

    return (
        <PageLayout
            title="My Bookings"
            description="View your travel booking information."
        >
            {booking ? (
                <div className="booking-card">
                    <h2>{booking.destination}</h2>
                    <p>Travel Date: {booking.travelDate}</p>
                    <p>Number of People: {booking.people}</p>
                    <p>Status: Demo Booking</p>
                </div>
            ) : (
                <p>You have no bookings yet.</p>
            )}
        </PageLayout>
    );
}

export default MyBookings;
