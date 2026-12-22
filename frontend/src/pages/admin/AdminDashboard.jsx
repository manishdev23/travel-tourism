import React from 'react';
import AdminLayout from './AdminLayout';

function AdminDashboard() {
    const stats = [
        { title: 'Total Users', count: 120 },
        { title: 'Destinations', count: 25 },
        { title: 'Hotels', count: 40 },
        { title: 'Tour Packages', count: 18 },
        { title: 'Bookings', count: 75 },
        { title: 'Reviews', count: 50 }
    ];

    return (
        <AdminLayout title="Admin Dashboard">
            <h2>Welcome, Administrator!</h2>
            <p>Manage your travel and tourism website here.</p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '20px',
                marginTop: '25px'
            }}>
                {stats.map((item) => (
                    <div key={item.title} style={{
                        background: 'white',
                        padding: '25px',
                        borderRadius: '10px',
                        boxShadow: '0 2px 8px #ddd'
                    }}>
                        <h3>{item.title}</h3>
                        <h1 style={{ color: '#198754' }}>{item.count}</h1>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}

export default AdminDashboard;