
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import PageLayout from './PageLayout';

const packages = {
    1: { name: 'Goa Holiday Package', duration: '3 Days / 2 Nights', price: 7500, description: 'Enjoy beaches, sightseeing and local food.' },
    2: { name: 'Kerala Nature Package', duration: '5 Days / 4 Nights', price: 12000, description: 'Explore backwaters, tea gardens and nature.' },
    3: { name: 'Coorg Adventure Package', duration: '3 Days / 2 Nights', price: 6500, description: 'Visit waterfalls, coffee estates and hills.' },
    4: { name: 'Manali Snow Package', duration: '6 Days / 5 Nights', price: 15000, description: 'Enjoy mountain views and snowy landscapes.' }
};

function PackageDetails() {
    const { id } = useParams();
    const item = packages[id];

    if (!item) {
        return <PageLayout title="Package not found" description="This package does not exist." />;
    }

    return (
        <PageLayout title={item.name} description="Tour package details">
            <h2>{item.duration}</h2>
            <p>{item.description}</p>
            <h3>Price: ₹{item.price} per person</h3>
            <Link to="/booking" className="action-link">Book This Package</Link>
        </PageLayout>
    );
}

export default PackageDetails;
