import React from 'react';
import AdminLayout from './AdminLayout';
import AdminTable from './AdminTable';

function ManageBookings() {
    const bookings = [
        [1, 'Rahul', 'Goa Beach Tour', '2026-12-20', 'Confirmed'],
        [2, 'Priya', 'Kerala Nature Tour', '2026-12-22', 'Pending'],
        [3, 'Arun', 'Coorg Adventure Tour', '2026-12-25', 'Cancelled']
    ];

    return (
        <AdminLayout title="Manage Bookings">
            <p>View customer tour bookings and their status.</p>

            <AdminTable
                columns={['Booking ID', 'Customer', 'Package', 'Date', 'Status']}
                rows={bookings}
            />
        </AdminLayout>
    );
}

export default ManageBookings;