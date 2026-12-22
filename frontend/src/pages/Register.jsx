
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import '../assets/styles/Auth.css';

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    channel: 'email'
  });

  const [challengeId, setChallengeId] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');

    if (form.password.length < 8) {
      setMessage('Password must contain at least 8 characters.');
      return;
    }

    setLoading(true);

    try {
      const response = await API.post('/auth/register', form);

      setChallengeId(response.data.challengeId);
      setOtpSent(true);
      setMessage(
        response.data.message || 'Gmail OTP sent successfully.'
      );

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Registration failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!challengeId) {
      setMessage('Please register again to request an OTP.');
      return;
    }

    if (!/^[0-9]{6}$/.test(otp)) {
      setMessage('Please enter a valid 6-digit OTP.');
      return;
    }

    setLoading(true);

    try {
      const response = await API.post('/auth/verify-otp', {
        challengeId,
        otp
      });

      localStorage.setItem('token', response.data.token);
      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      );

      setMessage('Registration successful!');
      navigate('/');

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'OTP verification failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>Travel &amp; Tourism</h2>
        <h3>Create Account</h3>

        <p>Register to explore beautiful destinations.</p>

        {!otpSent ? (
          <form onSubmit={handleRegister}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Gmail Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password (minimum 8 characters)"
              value={form.password}
              onChange={handleChange}
              minLength="8"
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Sending Gmail OTP...' : 'Register'}
            </button>

          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>

            <h4>Verify your Gmail OTP</h4>

            <p>
              Enter the 6-digit OTP sent to your registered Gmail address.
            </p>

            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
              }
              maxLength="6"
              inputMode="numeric"
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify Gmail OTP'}
            </button>

          </form>
        )}

        {message && (
          <p className="auth-message">{message}</p>
        )}

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <p>
          <Link to="/">Back to Home</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
