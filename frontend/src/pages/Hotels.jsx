
import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from './PageLayout';

const hotels = [
    { id: 1, name: 'Ocean View Hotel', location: 'Goa', price: 2500, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600' },
    { id: 2, name: 'Green Valley Resort', location: 'Coorg', price: 3500, image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600' },
    { id: 3, name: 'Lake View Hotel', location: 'Kerala', price: 3000, image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600' }
];

function Hotels() {
    return (
        <PageLayout title="Hotels" description="Find comfortable hotels for your trip.">
            <div className="item-grid">
                {hotels.map(hotel => (
                    <article className="item-card" key={hotel.id}>
                        <img src={hotel.image} alt={hotel.name} />
                        <div className="item-card-content">
                            <h2>{hotel.name}</h2>
                            <p>Location: {hotel.location}</p>
                            <h3>₹{hotel.price} / night</h3>
                            <Link to={`/hotels/${hotel.id}`}>View Hotel</Link>
                        </div>
                    </article>
                ))}
            </div>
        </PageLayout>
    );
}

export default Hotels;
