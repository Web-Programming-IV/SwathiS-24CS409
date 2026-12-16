import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

/**
 * Login Page
 * Authenticates students via POST /api/auth/login and navigates to /dashboard.
 */
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await authService.login({
        email: email.trim(),
        password,
        rememberMe,
      });

      if (response?.success) {
        navigate('/dashboard', { replace: true });
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        'Unable to sign in. Please verify your credentials and try again.';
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
              <div className="brand-tag">Student Book Marketplace</div>
            </div>
          </div>

          <div className="auth-illustration">
            <svg
              viewBox="0 0 360 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Illustration of stacked academic books"
            >
              <circle cx="180" cy="130" r="108" fill="#FFFCF8" fillOpacity="0.88" />
              <rect x="68" y="182" width="224" height="32" rx="8" fill="#70452F" />
              <rect x="78" y="188" width="204" height="20" rx="5" fill="#F5EEE5" />
              <rect x="86" y="148" width="188" height="30" rx="8" fill="#B77B57" />
              <rect x="96" y="154" width="168" height="18" rx="5" fill="#FFFCF8" />
              <path
                d="M94 90C94 82 100 76 108 76H172C176 76 180 80 180 85V142C180 137 174 134 168 134H106C99 134 94 128 94 121V90Z"
                fill="#FFFCF8"
                stroke="#70452F"
                strokeWidth="3"
              />
              <path
                d="M266 90C266 82 260 76 252 76H188C184 76 180 80 180 85V142C180 137 186 134 192 134H254C261 134 266 128 266 121V90Z"
                fill="#F5EEE5"
                stroke="#70452F"
                strokeWidth="3"
              />
              <path d="M214 76V54L224 62L234 54V76H214Z" fill="#B77B57" />
            </svg>
          </div>

          <div className="brand-note-card">
            <div className="brand-note-title">Secure Student Access</div>
            <p className="brand-note-text">
              Sign in with your BookNest account to view your student profile and
              manage your campus book listings.
            </p>
          </div>
        </section>

        {/* Right Login Form */}
        <section className="auth-form-panel">
          <span className="form-eyebrow">Student Sign In</span>
          <h1 className="auth-heading">Welcome Back!</h1>
          <p className="auth-subtitle">Your next chapter starts here.</p>

          {serverError && (
            <div className="alert-banner error" role="alert">
              {serverError}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="input-group">
              <label htmlFor="login-email" className="input-label">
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
                  id="login-email"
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
              <label htmlFor="login-password" className="input-label">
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
                  id="login-password"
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
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>

              <a
                href="#forgot-password"
                className="text-link"
                onClick={(e) => e.preventDefault()}
              >
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Signing In...' : 'Login'}
            </button>
          </form>

          <p className="auth-switch">
            New to BookNest?{' '}
            <Link to="/register" className="text-link">
              Create a Student Account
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

export default Login;
