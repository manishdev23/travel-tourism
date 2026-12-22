
import React from 'react';
import PageLayout from './PageLayout';

const homestays = [
    { name: 'Coorg Nature Homestay', location: 'Coorg', price: 1800 },
    { name: 'Mountain View Homestay', location: 'Manali', price: 2200 },
    { name: 'Backwater Homestay', location: 'Kerala', price: 2000 }
];

function Homestays() {
    return (
        <PageLayout title="Homestays" description="Enjoy a comfortable stay with local hospitality.">
            <div className="item-grid">
                {homestays.map((stay, index) => (
                    <article className="item-card" key={index}>
                        <div className="item-card-content">
                            <h2>{stay.name}</h2>
                            <p>Location: {stay.location}</p>
                            <h3>₹{stay.price} / night</h3>
                            <a href="/booking">Book Homestay</a>
                        </div>
                    </article>
                ))}
            </div>
        </PageLayout>
    );
}

export default Homestays;
