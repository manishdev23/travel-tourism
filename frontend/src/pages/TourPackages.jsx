
import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from './PageLayout';

const packages = [
    { id: 1, name: 'Goa Holiday Package', duration: '3 Days / 2 Nights', price: 7500 },
    { id: 2, name: 'Kerala Nature Package', duration: '5 Days / 4 Nights', price: 12000 },
    { id: 3, name: 'Coorg Adventure Package', duration: '3 Days / 2 Nights', price: 6500 },
    { id: 4, name: 'Manali Snow Package', duration: '6 Days / 5 Nights', price: 15000 }
];

function TourPackages() {
    return (
        <PageLayout title="Tour Packages" description="Choose a holiday package for your next trip.">
            <div className="item-grid">
                {packages.map(item => (
                    <article className="item-card" key={item.id}>
                        <div className="item-card-content">
                            <h2>{item.name}</h2>
                            <p>Duration: {item.duration}</p>
                            <h3>₹{item.price} per person</h3>
                            <Link to={`/packages/${item.id}`}>View Package</Link>
                        </div>
                    </article>
                ))}
            </div>
        </PageLayout>
    );
}

export default TourPackages;
