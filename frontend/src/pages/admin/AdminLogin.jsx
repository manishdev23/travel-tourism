import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (email === 'admin@gmail.com' && password === 'admin123') {
            localStorage.setItem('adminToken', 'demo-admin-token');
            navigate('/admin/dashboard');
        } else {
            setError('Invalid email or password');
        }
    }

    return (
        <div style={{
            minHeight: '75vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: '#f4f6f5'
        }}>
            <form onSubmit={handleSubmit} style={{
                background: 'white',
                padding: '35px',
                width: '320px',
                borderRadius: '10px',
                boxShadow: '0 2px 10px #ccc'
            }}>
                <h2 style={{ textAlign: 'center' }}>Admin Login</h2>

                <label>Email Address</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter admin email"
                    required
                    style={inputStyle}
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    required
                    style={inputStyle}
                />

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <button type="submit" style={{
                    width: '100%',
                    padding: '12px',
                    background: '#198754',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}>
                    Login
                </button>

                <p style={{ fontSize: '13px', marginTop: '15px' }}>
                    Demo email: admin@gmail.com
                    <br />
                    Demo password: admin123
                </p>
            </form>
        </div>
    );
}

const inputStyle = {
    width: '100%',
    padding: '10px',
    margin: '8px 0 18px',
    boxSizing: 'border-box'
};

export default AdminLogin;