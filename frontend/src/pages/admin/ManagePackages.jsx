import React from 'react';
import AdminLayout from './AdminLayout';
import AdminTable from './AdminTable';

function ManagePackages() {
    const packages = [
        [1, 'Goa Beach Tour', '3 Days', '₹8,000'],
        [2, 'Kerala Nature Tour', '5 Days', '₹12,000'],
        [3, 'Coorg Adventure Tour', '2 Days', '₹6,000'],
        [4, 'Manali Holiday', '6 Days', '₹15,000']
    ];

    return (
        <AdminLayout title="Manage Tour Packages">
            <p>View the available tour packages.</p>

            <AdminTable
                columns={['ID', 'Package Name', 'Duration', 'Price']}
                rows={packages}
            />
        </AdminLayout>
    );
}

export default ManagePackages;