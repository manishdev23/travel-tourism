
import React from 'react';

function BookingCard({ booking }) {
    if (!booking) return null;

    return (
        <div className="booking-card">

            <h3>{booking.destination || booking.packageName}</h3>

            <p>
                Booking ID: {booking._id || booking.id}
            </p>

            <p>
                Travel Date: {booking.travelDate}
            </p>

            <p>
                Number of People: {booking.numberOfPeople}
            </p>

            <p>
                Total Price: ₹{booking.totalPrice}
            </p>

            <p>
                Status: {booking.status || 'Pending'}
            </p>

        </div>
    );
}

export default BookingCard;
