import React, { useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * Register Page (EXP 3 connected to EXP 4 Auth API)
 * Allows students to create a BookNest account via POST /api/auth/register.
 */
function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    collegeName: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.collegeName.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setErrorMessage('All registration fields are required.');
      return;
    }
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Password and Confirm Password do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          collegeName: formData.collegeName.trim(),
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setErrorMessage(data.message || 'Registration failed.');
        return;
      }

      setSuccessMessage(
        data.message || 'Account created successfully! Please log in.'
      );
      setFormData({
        fullName: '',
        email: '',
        collegeName: '',
        password: '',
        confirmPassword: '',
      });
    } catch {
      setErrorMessage(
        'Cannot reach the Auth server (EXP 4 on port 5000). Please start EXP 4 server first.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="login-section">
      <div className="login-shell">
        <div className="login-brand-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="brand-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </span>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>
                BookNest
              </div>
              <div style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>
                Student Book Marketplace
              </div>
            </div>
          </div>

          <div style={{ margin: '26px auto', maxWidth: 280 }}>
            <svg viewBox="0 0 360 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of books and graduation cap">
              <circle cx="180" cy="130" r="108" fill="#FFFCF8" fillOpacity="0.88" />
              <rect x="74" y="176" width="212" height="32" rx="8" fill="#70452F" />
              <rect x="84" y="182" width="192" height="20" rx="5" fill="#F5EEE5" />
              <rect x="92" y="140" width="176" height="32" rx="8" fill="#B77B57" />
              <rect x="102" y="146" width="156" height="20" rx="5" fill="#FFFCF8" />
              <polygon points="180,60 258,92 180,124 102,92" fill="#38271D" />
              <path d="M132 106V128C132 135 154 142 180 142C206 142 228 135 228 128V106" fill="#70452F" />
            </svg>
          </div>

          <div style={{ backgroundColor: 'rgba(255, 252, 248, 0.78)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '14px 16px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-primary)', marginBottom: 4 }}>
              Join the Multi-College Community
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
              Register once to buy, sell, and exchange textbooks across BookNest.
            </p>
          </div>
        </div>

        <div className="login-form-panel">
          <span className="section-eyebrow">Student Registration</span>
          <h1 className="login-heading">Create Account</h1>
          <p className="login-subtitle">Get started with BookNest in seconds.</p>

          {errorMessage && (
            <div className="banner-alert error" role="alert">
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="banner-alert success" role="status">
              <p>{successMessage}</p>
              <Link to="/login" className="forgot-link" style={{ display: 'inline-block', marginTop: 6 }}>
                Proceed to Login &rarr;
              </Link>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label htmlFor="reg-name" className="field-label">Full Name</label>
              <input id="reg-name" name="fullName" type="text" className="field-control" placeholder="e.g., Swathi S" value={formData.fullName} onChange={handleChange} />
            </div>

            <div className="field-group">
              <label htmlFor="reg-email" className="field-label">Email Address</label>
              <input id="reg-email" name="email" type="email" className="field-control" placeholder="you@college.edu" value={formData.email} onChange={handleChange} />
            </div>

            <div className="field-group">
              <label htmlFor="reg-college" className="field-label">College Name</label>
              <input id="reg-college" name="collegeName" type="text" className="field-control" placeholder="e.g., Hindusthan Institute of Technology" value={formData.collegeName} onChange={handleChange} />
            </div>

            <div className="field-group">
              <label htmlFor="reg-pass" className="field-label">Password</label>
              <div className="input-icon-wrap">
                <input
                  id="reg-pass"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="field-control"
                  style={{ paddingRight: 60 }}
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="reg-confirm" className="field-label">Confirm Password</label>
              <input
                id="reg-confirm"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                className="field-control"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="forgot-link">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;
