import React from 'react';
import AdminLayout from './AdminLayout';
import AdminTable from './AdminTable';

function ManageDestinations() {
    const destinations = [
        [1, 'Goa', 'Beach Destination', 'India'],
        [2, 'Kerala', 'Nature Destination', 'India'],
        [3, 'Coorg', 'Hill Station', 'India'],
        [4, 'Manali', 'Mountain Destination', 'India']
    ];

    return (
        <AdminLayout title="Manage Destinations">
            <p>View the destinations listed on your website.</p>

            <AdminTable
                columns={['ID', 'Destination', 'Type', 'Country']}
                rows={destinations}
            />
        </AdminLayout>
    );
}

export default ManageDestinations;