
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PageLayout from './PageLayout';

const hotels = {
    1: { name: 'Ocean View Hotel', location: 'Goa', price: 2500 },
    2: { name: 'Green Valley Resort', location: 'Coorg', price: 3500 },
    3: { name: 'Lake View Hotel', location: 'Kerala', price: 3000 }
};

function HotelDetails() {
    const { id } = useParams();
    const hotel = hotels[id];

    if (!hotel) {
        return <PageLayout title="Hotel not found" description="This hotel does not exist." />;
    }

    return (
        <PageLayout title={hotel.name} description="Hotel information">
            <h2>{hotel.location}</h2>
            <p>Price per night: ₹{hotel.price}</p>
            <p>Comfortable rooms and convenient facilities.</p>
            <Link to="/booking" className="action-link">Book Hotel</Link>
        </PageLayout>
    );
}

export default HotelDetails;
