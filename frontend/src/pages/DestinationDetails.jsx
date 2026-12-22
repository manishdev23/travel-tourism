
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PageLayout from './PageLayout';

const places = {
    1: { name: 'Goa', description: 'Explore beaches, churches, markets and water sports.', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900' },
    2: { name: 'Kerala', description: 'Discover backwaters, hill stations and nature.', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900' },
    3: { name: 'Coorg', description: 'Enjoy coffee estates, waterfalls and green hills.', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=900' },
    4: { name: 'Manali', description: 'Visit mountain valleys and enjoy scenic views.', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900' },
    5: { name: 'Kashmir', description: 'Experience beautiful lakes and mountain scenery.', image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=900' }
};

function DestinationDetails() {
    const { id } = useParams();
    const place = places[id];

    if (!place) {
        return <PageLayout title="Destination not found" description="This destination does not exist." />;
    }

    return (
        <PageLayout title={place.name} description="Destination details">
            <img className="detail-image" src={place.image} alt={place.name} />
            <p>{place.description}</p>
            <Link to="/booking" className="action-link">Book Your Trip</Link>
        </PageLayout>
    );
}

export default DestinationDetails;
