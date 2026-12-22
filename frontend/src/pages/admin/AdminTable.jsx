import React from 'react';

function AdminTable({ columns, rows }) {
    return (
        <div style={{ overflowX: 'auto', background: 'white', padding: '15px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column} style={cellStyle}>{column}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index}>
                            {row.map((value, cellIndex) => (
                                <td key={cellIndex} style={cellStyle}>{value}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

const cellStyle = {
    border: '1px solid #ddd',
    padding: '12px',
    textAlign: 'left'
};

export default AdminTable;