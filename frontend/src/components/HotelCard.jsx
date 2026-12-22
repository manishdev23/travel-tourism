
import React from 'react';
import { Link } from 'react-router-dom';

function HotelCard({ hotel }) {
    if (!hotel) return null;

    return (
        <div className="hotel-card">

            <img
                src={hotel.image}
                alt={hotel.name}
            />

            <div className="card-content">

                <h3>{hotel.name}</h3>

                <p>{hotel.location}</p>

                <p>Rating: {hotel.rating || 'Not rated'} / 5</p>

                <h4>
                    ₹{hotel.pricePerNight || hotel.price || 0} / night
                </h4>

                <Link
                    to={`/hotels/${hotel._id || hotel.id}`}
                    className="card-button"
                >
                    View Hotel
                </Link>

            </div>

        </div>
    );
}

export default HotelCard;
