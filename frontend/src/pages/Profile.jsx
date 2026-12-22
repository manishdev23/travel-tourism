
import React, { useState } from 'react';
import PageLayout from './PageLayout';

function Profile() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setMessage('Profile updated in this demo.');
    }

    return (
        <PageLayout
            title="My Profile"
            description="View and update your personal information."
        >
            <form className="form-container" onSubmit={handleSubmit}>
                <label>Full Name</label>
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                />

                <label>Email Address</label>
                <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />

                <button type="submit">Update Profile</button>
                <p>{message}</p>
            </form>
        </PageLayout>
    );
}

export default Profile;
