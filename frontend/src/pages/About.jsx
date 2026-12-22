
import React from 'react';
import PageLayout from './PageLayout';

function About() {
    return (
        <PageLayout
            title="About TravelWorld"
            description="Discover the story behind our travel platform."
        >
            <h2>Welcome to TravelWorld</h2>
            <p>
                TravelWorld helps people discover beautiful destinations,
                hotels, homestays and tour packages.
            </p>

            <h2>Our Mission</h2>
            <p>
                Our mission is to make travel planning simple,
                convenient and enjoyable.
            </p>

            <h2>Our Services</h2>
            <ul>
                <li>Tourist destination information</li>
                <li>Hotel and homestay discovery</li>
                <li>Tour package information</li>
                <li>Online booking facilities</li>
            </ul>
        </PageLayout>
    );
}

export default About;
