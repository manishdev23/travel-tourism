import React from 'react';
import AdminLayout from './AdminLayout';
import AdminTable from './AdminTable';

function ManageUsers() {
    const users = [
        [1, 'Rahul', 'rahul@gmail.com', 'Customer', 'Active'],
        [2, 'Priya', 'priya@gmail.com', 'Customer', 'Active'],
        [3, 'Arun', 'arun@gmail.com', 'Customer', 'Inactive']
    ];

    return (
        <AdminLayout title="Manage Users">
            <h2>Registered Users</h2>

            <p>View and manage registered users.</p>

            <AdminTable
                columns={['ID', 'Name', 'Email', 'Role', 'Status']}
                rows={users}
            />
        </AdminLayout>
    );
}

export default ManageUsers;