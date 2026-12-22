
import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div>
                    <h2>TravelWorld</h2>
                    <p>
                        Discover beautiful destinations and
                        enjoy unforgettable travel experiences.
                    </p>
                </div>

                <div>
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/destinations">Destinations</Link>
                    <Link to="/hotels">Hotels</Link>
                    <Link to="/packages">Packages</Link>
                </div>

                <div>
                    <h3>Contact Us</h3>
                    <p>Email: info@travelworld.com</p>
                    <p>Phone: +91 9876543210</p>
                    <p>India</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} TravelWorld.
                    All Rights Reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;
