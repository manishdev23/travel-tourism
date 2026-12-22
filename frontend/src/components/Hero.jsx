
import React from 'react';
import { Link } from 'react-router-dom';

function Hero({
    title = 'Explore the World with Us',
    subtitle = 'Discover beautiful destinations and plan your next trip.',
    image = '/images/travel-bg.jpg'
}) {
    return (
        <section
            className="hero"
            style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${image})`
            }}
        >
            <div className="hero-content">

                <h1>{title}</h1>

                <p>{subtitle}</p>

                <Link to="/destinations" className="hero-button">
                    Explore Destinations
                </Link>

            </div>
        </section>
    );
}

export default Hero;
