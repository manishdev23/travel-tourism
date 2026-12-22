import React from 'react';
import AdminLayout from './AdminLayout';
import AdminTable from './AdminTable';

function ManageHotels() {
    const hotels = [
        [1, 'Ocean View Hotel', 'Goa', '₹3,000'],
        [2, 'Green Valley Resort', 'Coorg', '₹4,000'],
        [3, 'Lake Palace Hotel', 'Kerala', '₹5,000']
    ];

    return (
        <AdminLayout title="Manage Hotels">
            <p>View hotels and their locations and prices.</p>

            <AdminTable
                columns={['ID', 'Hotel Name', 'Location', 'Price Per Night']}
                rows={hotels}
            />
        </AdminLayout>
    );
}

export default ManageHotels;