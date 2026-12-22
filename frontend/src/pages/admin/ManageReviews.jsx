import React from 'react';
import AdminLayout from './AdminLayout';
import AdminTable from './AdminTable';

function ManageReviews() {
    const reviews = [
        [1, 'Rahul', 'Goa', 5, 'Excellent experience'],
        [2, 'Priya', 'Kerala', 4, 'Beautiful place'],
        [3, 'Arun', 'Coorg', 5, 'Wonderful trip']
    ];

    return (
        <AdminLayout title="Manage Reviews">
            <p>View customer feedback and ratings.</p>

            <AdminTable
                columns={['Review ID', 'Customer', 'Destination', 'Rating', 'Comment']}
                rows={reviews}
            />
        </AdminLayout>
    );
}

export default ManageReviews;