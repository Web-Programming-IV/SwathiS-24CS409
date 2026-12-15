import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/**
 * Login Page (EXP 3 connected to EXP 4 JWT Authentication API)
 */
function Login({ onLoginSuccess }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setErrorMessage('Please enter a valid student email address.');
      return;
    }

    if (!password || password.length < 6) {
      setErrorMessage('Please enter a password with at least 6 characters.');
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
        setErrorMessage(data.message || 'Invalid email or password.');
        return;
      }

      localStorage.removeItem('booknest_auth_token');
      localStorage.removeItem('booknest_auth_user');
      sessionStorage.removeItem('booknest_auth_token');
      sessionStorage.removeItem('booknest_auth_user');

      const storage = rememberMe ? localStorage : sessionStorage;
      if (data.token) storage.setItem('booknest_auth_token', data.token);
      if (data.user) storage.setItem('booknest_auth_user', JSON.stringify(data.user));

      if (onLoginSuccess) {
        onLoginSuccess(data.user);
      }

      setSuccessMessage(`Welcome back, ${data.user.fullName}! Redirecting...`);
      setTimeout(() => {
        navigate('/explore');
      }, 500);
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

          <div style={{ margin: '26px auto', maxWidth: 310 }}>
            <svg viewBox="0 0 360 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of stacked academic books">
              <circle cx="180" cy="130" r="108" fill="#FFFCF8" fillOpacity="0.88" />
              <rect x="68" y="182" width="224" height="32" rx="8" fill="#70452F" />
              <rect x="78" y="188" width="204" height="20" rx="5" fill="#F5EEE5" />
              <rect x="86" y="148" width="188" height="30" rx="8" fill="#B77B57" />
              <rect x="96" y="154" width="168" height="18" rx="5" fill="#FFFCF8" />
              <path d="M94 90C94 82 100 76 108 76H172C176 76 180 80 180 85V142C180 137 174 134 168 134H106C99 134 94 128 94 121V90Z" fill="#FFFCF8" stroke="#70452F" strokeWidth="3" />
              <path d="M266 90C266 82 260 76 252 76H188C184 76 180 80 180 85V142C180 137 186 134 192 134H254C261 134 266 128 266 121V90Z" fill="#F5EEE5" stroke="#70452F" strokeWidth="3" />
              <path d="M214 76V54L224 62L234 54V76H214Z" fill="#B77B57" />
            </svg>
          </div>

          <div style={{ backgroundColor: 'rgba(255, 252, 248, 0.78)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '14px 16px' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-primary)', marginBottom: 4 }}>
              Your campus. Your books. Your community.
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--color-text-muted)' }}>
              Sign in with your BookNest account (powered by EXP 4 JWT Auth).
            </p>
          </div>
        </div>

        <div className="login-form-panel">
          <span className="section-eyebrow">Student Portal</span>
          <h1 className="login-heading">Welcome Back!</h1>
          <p className="login-subtitle">Your next chapter starts here.</p>

          {errorMessage && (
            <div className="banner-alert error" role="alert">
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="banner-alert success" role="status">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label htmlFor="login-email" className="field-label">
                Email Address
              </label>
              <div className="input-icon-wrap">
                <span className="input-icon-left" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  id="login-email"
                  type="email"
                  className="login-input"
                  placeholder="you@college.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="login-password" className="field-label">
                Password
              </label>
              <div className="input-icon-wrap">
                <span className="input-icon-left" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="login-input has-toggle"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-wrap">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>

              <a
                href="#forgot-password"
                className="forgot-link"
                onClick={(e) => e.preventDefault()}
              >
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
              {isSubmitting ? 'Signing In...' : 'Login'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            Don&apos;t have an account?{' '}
            <Link to="/register" className="forgot-link">
              Register now
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;
