import React, { useState } from 'react';

/**
 * LoginForm Component (EXP 1)
 * Connected to EXP 4 JWT Authentication API (/api/auth/login).
 */
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = 'Please enter your student email address.';
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g., student@college.edu).';
    }

    if (!password) {
      newErrors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Authenticate against EXP 4 Auth API (/api/auth/login)
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmittedMessage('');
    setAuthError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password,
          rememberMe,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setAuthError(data.message || 'Invalid email or password.');
        return;
      }

      const storage = rememberMe ? localStorage : sessionStorage;
      if (data.token) storage.setItem('booknest_auth_token', data.token);
      if (data.user) storage.setItem('booknest_auth_user', JSON.stringify(data.user));

      setSubmittedMessage(
        `Welcome back, ${data.user.fullName} (${data.user.collegeName})! Authenticated via BookNest JWT.`
      );
    } catch {
      setAuthError(
        'Cannot reach the Auth server (EXP 4 on port 5000). Please start EXP 4 server first.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-panel">
      <div className="form-header">
        <span className="form-eyebrow">Student Portal</span>
        <h1 className="form-heading">Welcome Back!</h1>
        <p className="form-subtitle">Your next chapter starts here.</p>
      </div>

      {authError && (
        <div
          className="status-banner"
          role="alert"
          style={{
            backgroundColor: '#fdf1ef',
            color: '#b43c2c',
            border: '1px solid rgba(180, 60, 44, 0.3)',
            marginBottom: 16,
          }}
        >
          {authError}
        </div>
      )}

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <div className="input-group">
          <label htmlFor="email" className="input-label">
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
              id="email"
              type="email"
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              placeholder="you@college.edu"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
              }}
              autoComplete="email"
            />
          </div>
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="password" className="input-label">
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
              id="password"
              type={showPassword ? 'text' : 'password'}
              className={`form-input has-toggle ${errors.password ? 'input-error' : ''}`}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
              }}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        <div className="form-options">
          <label className="remember-label">
            <input
              type="checkbox"
              className="remember-checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember Me</span>
          </label>

          <a href="http://localhost:5174/register" className="forgot-link">
            New Student? Register
          </a>
        </div>

        <button type="submit" className="login-submit-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Signing In...' : 'Login'}
        </button>
      </form>

      {submittedMessage && (
        <div className="status-banner success" role="status">
          <p>{submittedMessage}</p>
          <p style={{ marginTop: 8 }}>
            <a href="http://localhost:5173" style={{ fontWeight: 700, textDecoration: 'underline' }}>
              Open BookNest Marketplace (EXP 3) &rarr;
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

export default LoginForm;
