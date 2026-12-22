
import React from 'react';
import { Link } from 'react-router-dom';

function DestinationCard({ destination }) {
    if (!destination) return null;

    return (
        <div className="destination-card">

            <img
                src={destination.image}
                alt={destination.name}
            />

            <div className="card-content">

                <h3>{destination.name}</h3>

                <p>{destination.description}</p>

                {destination.location && (
                    <p>Location: {destination.location}</p>
                )}

                <Link
                    to={`/destinations/${destination._id || destination.id}`}
                    className="card-button"
                >
                    Explore More
                </Link>

            </div>

        </div>
    );
}

export default DestinationCard;
