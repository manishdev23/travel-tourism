
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../assets/styles/Profile.css';

function Profile() {
  let savedUser = {};

  try {
    savedUser = JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    savedUser = {};
  }

  const [formData, setFormData] = useState({
    name: savedUser.name || savedUser.fullName || '',
    email: savedUser.email || ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      setMessage('Please enter your full name and email address.');
      return;
    }

    try {
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

      const updatedUser = {
        ...currentUser,
        name: formData.name.trim(),
        email: formData.email.trim()
      };

      localStorage.setItem('user', JSON.stringify(updatedUser));

      setMessage('Profile updated successfully!');
    } catch {
      setMessage('Unable to update your profile. Please try again.');
    }
  };

  const isLoggedIn = Boolean(localStorage.getItem('token'));

  return (
    <>
      <Navbar />

      <main className="profile-page">

        {/* Hero Section */}
        <section className="profile-hero">
          <div className="profile-hero-content">
            <span>YOUR ACCOUNT • YOUR INFORMATION</span>

            <h1>My Profile</h1>

            <p>
              Manage your personal information and keep your
              travel account details up to date.
            </p>

            {isLoggedIn && (
              <Link to="/dashboard" className="profile-dashboard-btn">
                ← Back to Dashboard
              </Link>
            )}
          </div>
        </section>

        {/* Profile Section */}
        <section className="profile-section">

          <div className="profile-card">

            <div className="profile-card-heading">
              <div className="profile-avatar">
                {formData.name
                  ? formData.name.charAt(0).toUpperCase()
                  : 'U'}
              </div>

              <h2>Personal Information</h2>

              <p>Update your account details below.</p>
            </div>

            <form className="profile-form" onSubmit={handleSubmit}>

              <div className="profile-form-group">
                <label htmlFor="name">Full Name</label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-form-group">
                <label htmlFor="email">Email Address</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {message && (
                <div className="profile-message" role="status">
                  {message}
                </div>
              )}

              <button type="submit" className="profile-update-btn">
                Update Profile
              </button>

            </form>
          </div>

        </section>

        {/* CTA Section */}
        <section className="profile-cta">
          <h2>Ready for Your Next Journey?</h2>

          <p>
            Explore beautiful destinations and create unforgettable memories.
          </p>

          <Link to="/destinations" className="profile-explore-btn">
            Explore Destinations
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Profile;
