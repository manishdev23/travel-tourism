import React from 'react';
import { Link } from 'react-router-dom';

function AdminLayout({ title, children }) {
    return (
        <div style={{ display: 'flex', minHeight: '80vh', fontFamily: 'Arial' }}>
            <aside style={{
                width: '220px',
                background: '#173b2c',
                color: 'white',
                padding: '20px'
            }}>
                <h2>Travel Admin</h2>

                <nav style={{ display: 'grid', gap: '18px', marginTop: '30px' }}>
                    <Link style={linkStyle} to="/admin/dashboard">Dashboard</Link>
                    <Link style={linkStyle} to="/admin/users">Manage Users</Link>
                    <Link style={linkStyle} to="/admin/destinations">Destinations</Link>
                    <Link style={linkStyle} to="/admin/hotels">Hotels</Link>
                    <Link style={linkStyle} to="/admin/packages">Packages</Link>
                    <Link style={linkStyle} to="/admin/bookings">Bookings</Link>
                    <Link style={linkStyle} to="/admin/reviews">Reviews</Link>
                    <Link style={linkStyle} to="/admin/login">Logout</Link>
                </nav>
            </aside>

            <main style={{ flex: 1, padding: '30px', background: '#f4f6f5' }}>
                <h1>{title}</h1>
                {children}
            </main>
        </div>
    );
}

const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px'
};

export default AdminLayout;