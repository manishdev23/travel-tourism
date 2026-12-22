
import React from 'react';
import { Link } from 'react-router-dom';

function PackageCard({ tourPackage }) {
    if (!tourPackage) return null;

    return (
        <div className="package-card">

            <img
                src={tourPackage.image}
                alt={tourPackage.name}
            />

            <div className="card-content">

                <h3>{tourPackage.name}</h3>

                <p>{tourPackage.description}</p>

                <p>Duration: {tourPackage.duration}</p>

                <h4>₹{tourPackage.price}</h4>

                <Link
                    to={`/packages/${tourPackage._id || tourPackage.id}`}
                    className="card-button"
                >
                    View Package
                </Link>

            </div>

        </div>
    );
}

export default PackageCard;
