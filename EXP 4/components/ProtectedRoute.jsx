import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import authService from '../services/authService';

/**
 * ProtectedRoute Component
 * Verifies the user's JWT session via GET /api/auth/me before rendering protected pages.
 * Unauthenticated or invalid/expired sessions are redirected to /login.
 */
function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('checking'); // 'checking' | 'authorized' | 'unauthorized'
  const [user, setUser] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const verifyAuth = async () => {
      try {
        const data = await authService.getProfile();
        if (isMounted && data?.success && data?.user) {
          setUser(data.user);
          setStatus('authorized');
        } else if (isMounted) {
          authService.clearSession();
          setStatus('unauthorized');
        }
      } catch {
        if (isMounted) {
          authService.clearSession();
          setStatus('unauthorized');
        }
      }
    };

    verifyAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  if (status === 'checking') {
    return (
      <div className="loading-screen">
        <div className="loading-card">Verifying your BookNest session...</div>
      </div>
    );
  }

  if (status === 'unauthorized') {
    return <Navigate to="/login" replace />;
  }

  return React.cloneElement(children, { user });
}

export default ProtectedRoute;
