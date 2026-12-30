
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import API from '../services/api';
import '../assets/styles/Auth.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState('login');

  const [form, setForm] = useState({
    email: '',
    password: '',
    otp: ''
  });

  const [resetForm, setResetForm] = useState({
    email: '',
    phone: '',
    channel: 'email',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [challengeId, setChallengeId] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Resend OTP states
  const [resending, setResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // OTP resend countdown
  useEffect(() => {
    if (resendTimer <= 0) return;

    const timer = setTimeout(() => {
      setResendTimer((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendTimer]);

  // Login form changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Forgot password form changes
  const handleResetChange = (e) => {
    const { name, value } = e.target;

    setResetForm((previous) => ({
      ...previous,
      [name]:
        name === 'phone'
          ? value.replace(/\D/g, '').slice(0, 10)
          : name === 'otp'
            ? value.replace(/\D/g, '').slice(0, 6)
            : value
    }));
  };

  // LOGIN: Send Gmail OTP
  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    const email = form.email.trim().toLowerCase();

    if (!email || !form.password) {
      setMessage('Enter your Gmail address and password.');
      return;
    }

    setLoading(true);

    try {
      const response = await API.post('/auth/login', {
        email,
        password: form.password
      });

      if (!response.data.challengeId) {
        throw new Error(
          'OTP challenge ID was not returned by the server.'
        );
      }

      setChallengeId(response.data.challengeId);
      setOtpSent(true);
      setResendTimer(30);

      setForm((previous) => ({
        ...previous,
        email,
        otp: ''
      }));

      setMessage(
        response.data.message ||
        'Gmail OTP sent successfully. Check your inbox.'
      );

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        'Login failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // LOGIN: RESEND GMAIL OTP
  const handleResendOtp = async () => {
    if (resending || resendTimer > 0 || loading) return;

    if (!form.email || !form.password) {
      setMessage('Please enter your Gmail address and password again.');
      setOtpSent(false);
      return;
    }

    setResending(true);
    setMessage('');

    try {
      const response = await API.post('/auth/login', {
        email: form.email.trim().toLowerCase(),
        password: form.password
      });

      if (!response.data.challengeId) {
        throw new Error(
          'New OTP challenge ID was not returned by the server.'
        );
      }

      setChallengeId(response.data.challengeId);

      setForm((previous) => ({
        ...previous,
        otp: ''
      }));

      setOtpSent(true);
      setResendTimer(30);

      setMessage(
        response.data.message ||
        'A new verification OTP has been sent to your Gmail.'
      );

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        'Unable to resend OTP. Please try again.'
      );
    } finally {
      setResending(false);
    }
  };

  // LOGIN: Verify Gmail OTP
  const handleVerifyLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!/^[0-9]{6}$/.test(form.otp)) {
      setMessage('Enter a valid 6-digit OTP.');
      return;
    }

    setLoading(true);

    try {
      const response = await API.post('/auth/verify-login-otp', {
        challengeId,
        otp: form.otp
      });

      if (!response.data.token || !response.data.user) {
        throw new Error('Login response is incomplete.');
      }

      // Save login details
      localStorage.setItem('token', response.data.token);

      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      );

      setMessage(
        'Login successful! Welcome to Travel & Tourism.'
      );

      setResendTimer(0);

      // Redirect after successful login
      const user = response.data.user;

      let redirectPath = '/dashboard';

      if (user.role === 'admin') {
        redirectPath = '/admin/dashboard';
      } else {
        redirectPath = location.state?.from || '/dashboard';
      }

      setTimeout(() => {
        navigate(redirectPath, { replace: true });
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        'Invalid OTP. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // FORGOT PASSWORD: Request OTP
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setMessage('');

    const email = resetForm.email.trim().toLowerCase();

    if (!email) {
      setMessage('Enter your registered Gmail address.');
      return;
    }

    if (
      resetForm.channel === 'phone' &&
      !/^[0-9]{10}$/.test(resetForm.phone)
    ) {
      setMessage('Enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);

    try {
      const response = await API.post('/auth/forgot-password', {
        email,
        ...(resetForm.channel === 'phone' && {
          phone: resetForm.phone
        }),
        channel: resetForm.channel
      });

      if (!response.data.challengeId) {
        throw new Error(
          'Password reset challenge ID was not returned.'
        );
      }

      setChallengeId(response.data.challengeId);
      setMode('reset');

      setMessage(
        response.data.message ||
        'Password reset OTP sent successfully.'
      );

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        'Unable to send reset OTP.'
      );
    } finally {
      setLoading(false);
    }
  };

  // RESET PASSWORD
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!/^[0-9]{6}$/.test(resetForm.otp)) {
      setMessage('Enter a valid 6-digit OTP.');
      return;
    }

    if (resetForm.newPassword.length < 8) {
      setMessage('Password must contain at least 8 characters.');
      return;
    }

    if (
      resetForm.newPassword !== resetForm.confirmPassword
    ) {
      setMessage('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const response = await API.post('/auth/reset-password', {
        challengeId,
        otp: resetForm.otp,
        newPassword: resetForm.newPassword
      });

      setMessage(
        response.data.message ||
        'Password changed successfully.'
      );

      setMode('login');
      setOtpSent(false);
      setChallengeId('');
      setResendTimer(0);

      setForm({
        email: resetForm.email.trim().toLowerCase(),
        password: '',
        otp: ''
      });

      setResetForm({
        email: '',
        phone: '',
        channel: 'email',
        otp: '',
        newPassword: '',
        confirmPassword: ''
      });

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Password reset failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Back to login
  const goToLogin = () => {
    setMode('login');
    setOtpSent(false);
    setChallengeId('');
    setMessage('');
    setResendTimer(0);

    setResetForm({
      email: '',
      phone: '',
      channel: 'email',
      otp: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  // Back to login details
  const goBackToLoginForm = () => {
    setOtpSent(false);
    setChallengeId('');
    setResendTimer(0);

    setForm((previous) => ({
      ...previous,
      otp: ''
    }));

    setMessage('');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>Travel &amp; Tourism</h2>

        {/* LOGIN PAGE */}
        {mode === 'login' && (
          <>
            <h3>Welcome Back</h3>

            <p>
              Login to continue your journey.
            </p>

            {!otpSent ? (
              <form onSubmit={handleLogin}>

                <p className="login-instruction">
                  Enter your registered Gmail address and
                  password. We will send a 6-digit verification
                  OTP to your Gmail.
                </p>

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading
                    ? 'Sending OTP...'
                    : 'Login & Send OTP'}
                </button>

                <p className="forgot-link">
                  <button
                    type="button"
                    className="forgot-button"
                    onClick={() => {
                      setMode('forgot');
                      setOtpSent(false);
                      setChallengeId('');
                      setResendTimer(0);
                      setMessage('');
                    }}
                  >
                    Forgot Password?
                  </button>
                </p>

              </form>
            ) : (
              <form onSubmit={handleVerifyLogin}>

                <h3>Verify Login OTP</h3>

                <p className="login-instruction">
                  Enter the 6-digit OTP sent to your
                  registered Gmail address.
                </p>

                <input
                  type="text"
                  name="otp"
                  placeholder="Enter 6-digit OTP"
                  value={form.otp}
                  onChange={(e) =>
                    setForm((previous) => ({
                      ...previous,
                      otp: e.target.value
                        .replace(/\D/g, '')
                        .slice(0, 6)
                    }))
                  }
                  maxLength="6"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading
                    ? 'Verifying...'
                    : 'Verify OTP & Login'}
                </button>

                {/* RESEND OTP BUTTON */}
                <button
                  type="button"
                  className="resend-otp-btn"
                  onClick={handleResendOtp}
                  disabled={
                    resending ||
                    resendTimer > 0 ||
                    loading
                  }
                >
                  {resending
                    ? 'Sending New OTP...'
                    : resendTimer > 0
                      ? `Resend OTP in ${resendTimer}s`
                      : 'Resend OTP'}
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={goBackToLoginForm}
                >
                  Back
                </button>

              </form>
            )}
          </>
        )}

        {/* FORGOT PASSWORD PAGE */}
        {mode === 'forgot' && (
          <>
            <h3>Forgot Password?</h3>

            <p>
              Verify your account to reset your password.
            </p>

            <form onSubmit={handleForgotPassword}>

              <input
                type="email"
                name="email"
                placeholder="Registered Email Address"
                value={resetForm.email}
                onChange={handleResetChange}
                autoComplete="email"
                required
              />

              {resetForm.channel === 'phone' && (
                <input
                  type="tel"
                  name="phone"
                  placeholder="Registered 10-digit Mobile Number"
                  value={resetForm.phone}
                  onChange={handleResetChange}
                  maxLength="10"
                  pattern="[0-9]{10}"
                  inputMode="numeric"
                  required
                />
              )}

              <div className="otp-selection">

                <h4>Choose OTP Method</h4>

                <label>
                  <input
                    type="radio"
                    name="channel"
                    value="email"
                    checked={resetForm.channel === 'email'}
                    onChange={handleResetChange}
                  />
                  Gmail OTP
                </label>

                <label>
                  <input
                    type="radio"
                    name="channel"
                    value="phone"
                    checked={resetForm.channel === 'phone'}
                    onChange={handleResetChange}
                  />
                  Mobile SMS OTP
                </label>

              </div>

              <button type="submit" disabled={loading}>
                {loading
                  ? 'Sending OTP...'
                  : 'Send Reset OTP'}
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={goToLogin}
              >
                Back to Login
              </button>

            </form>
          </>
        )}

        {/* RESET PASSWORD PAGE */}
        {mode === 'reset' && (
          <>
            <h3>Reset Password</h3>

            <p>
              Enter your OTP and create a new password.
            </p>

            <form onSubmit={handleResetPassword}>

              <input
                type="text"
                name="otp"
                placeholder="Enter 6-digit OTP"
                value={resetForm.otp}
                onChange={handleResetChange}
                maxLength="6"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
              />

              <input
                type="password"
                name="newPassword"
                placeholder="New Password (minimum 8 characters)"
                value={resetForm.newPassword}
                onChange={handleResetChange}
                minLength="8"
                autoComplete="new-password"
                required
              />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm New Password"
                value={resetForm.confirmPassword}
                onChange={handleResetChange}
                minLength="8"
                autoComplete="new-password"
                required
              />

              <button type="submit" disabled={loading}>
                {loading
                  ? 'Resetting...'
                  : 'Reset Password'}
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={goToLogin}
              >
                Back to Login
              </button>

            </form>
          </>
        )}

        {/* SUCCESS AND ERROR MESSAGES */}
        {message && (
          <p className="auth-message" role="status">
            {message}
          </p>
        )}

        <p>
          Don't have an account?{' '}
          <Link to="/register">Register</Link>
        </p>

        <p>
          <Link to="/">Back to Home</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
