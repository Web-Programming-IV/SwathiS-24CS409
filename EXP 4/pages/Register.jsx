import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import authService from '../services/authService';

/**
 * Register Page
 * Allows college students to create a BookNest account via POST /api/auth/register.
 */
function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    collegeName: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      nextErrors.password = 'Please create a password.';
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters long.';
    }

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.collegeName.trim()) {
      nextErrors.collegeName = 'Please enter your college name.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');
    setSuccessMessage('');

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await authService.register({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        collegeName: formData.collegeName.trim(),
      });

      if (response?.success) {
        setSuccessMessage(
          response.message || 'Account created successfully! You can now log in.'
        );
        setFormData({
          fullName: '',
          email: '',
          password: '',
          confirmPassword: '',
          collegeName: '',
        });
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        'Registration failed. Please check your details and try again.';
      setServerError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <main className="auth-shell">
        {/* Left Branding Panel */}
        <section className="auth-brand-panel" aria-label="BookNest Branding">
          <div className="brand-header">
            <div className="brand-logo-box" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </div>
            <div>
              <div className="brand-name">BookNest</div>
              <div className="brand-tag">Multi-College Marketplace</div>
            </div>
          </div>

          <div className="auth-illustration">
            <svg
              viewBox="0 0 360 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Illustration of books and graduation cap"
            >
              <circle cx="180" cy="130" r="108" fill="#FFFCF8" fillOpacity="0.88" />
              <rect x="74" y="176" width="212" height="32" rx="8" fill="#70452F" />
              <rect x="84" y="182" width="192" height="20" rx="5" fill="#F5EEE5" />
              <rect x="92" y="140" width="176" height="32" rx="8" fill="#B77B57" />
              <rect x="102" y="146" width="156" height="20" rx="5" fill="#FFFCF8" />
              <polygon points="180,60 258,92 180,124 102,92" fill="#38271D" />
              <path d="M132 106V128C132 135 154 142 180 142C206 142 228 135 228 128V106" fill="#70452F" />
              <line x1="252" y1="94" x2="252" y2="128" stroke="#B77B57" strokeWidth="3" />
              <circle cx="252" cy="132" r="5" fill="#B77B57" />
            </svg>
          </div>

          <div className="brand-note-card">
            <div className="brand-note-title">Join Your Campus Community</div>
            <p className="brand-note-text">
              Create your student account to buy, sell, and exchange academic
              textbooks across colleges.
            </p>
          </div>
        </section>

        {/* Right Registration Form */}
        <section className="auth-form-panel">
          <span className="form-eyebrow">Student Registration</span>
          <h1 className="auth-heading">Create Your Account</h1>
          <p className="auth-subtitle">Start sharing and discovering campus books.</p>

          {serverError && (
            <div className="alert-banner error" role="alert">
              {serverError}
            </div>
          )}

          {successMessage && (
            <div className="alert-banner success" role="status">
              <p style={{ marginBottom: 8 }}>{successMessage}</p>
              <Link to="/login" className="text-link">
                Go to Login Page &rarr;
              </Link>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {/* Full Name */}
            <div className="input-group">
              <label htmlFor="fullName" className="input-label">
                Full Name
              </label>
              <div className="input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className={`form-input ${errors.fullName ? 'input-error' : ''}`}
                  placeholder="e.g., Swathi S"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
              {errors.fullName && <span className="field-error">{errors.fullName}</span>}
            </div>

            {/* Email Address */}
            <div className="input-group">
              <label htmlFor="reg-email" className="input-label">
                Email Address
              </label>
              <div className="input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  placeholder="you@college.edu"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            {/* College Name */}
            <div className="input-group">
              <label htmlFor="collegeName" className="input-label">
                College Name
              </label>
              <div className="input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </span>
                <input
                  id="collegeName"
                  name="collegeName"
                  type="text"
                  className={`form-input ${errors.collegeName ? 'input-error' : ''}`}
                  placeholder="e.g., Hindusthan Institute of Technology"
                  value={formData.collegeName}
                  onChange={handleChange}
                />
              </div>
              {errors.collegeName && (
                <span className="field-error">{errors.collegeName}</span>
              )}
            </div>

            {/* Password */}
            <div className="input-group">
              <label htmlFor="reg-password" className="input-label">
                Password
              </label>
              <div className="input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="reg-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input has-toggle ${errors.password ? 'input-error' : ''}`}
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            {/* Confirm Password */}
            <div className="input-group">
              <label htmlFor="confirmPassword" className="input-label">
                Confirm Password
              </label>
              <div className="input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  className={`form-input has-toggle ${errors.confirmPassword ? 'input-error' : ''}`}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {errors.confirmPassword && (
                <span className="field-error">{errors.confirmPassword}</span>
              )}
            </div>

            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="auth-switch">
            Already have a BookNest account?{' '}
            <Link to="/login" className="text-link">
              Login here
            </Link>
          </p>
        </section>
      </main>

      <footer className="auth-footer">
        Your campus. Your books. Your community.
      </footer>
    </div>
  );
}

export default Register;
