import axios from 'axios';

/**
 * Authentication Service (Axios)
 *
 * Security Approach:
 * - Backend sets an HttpOnly, SameSite=Lax cookie ("booknest_token") on login,
 *   preventing XSS scripts from reading the cookie directly.
 * - `withCredentials: true` ensures Axios automatically sends that HttpOnly cookie.
 * - For convenience across API clients or when Remember Me is toggled, the token
 *   is also attached via Authorization Bearer header from sessionStorage/localStorage
 *   and cleared completely on logout.
 */

const TOKEN_KEY = 'booknest_auth_token';
const USER_KEY = 'booknest_auth_user';

const api = axios.create({
  baseURL: '/api/auth',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach Bearer token if present in browser storage
api.interceptors.request.use((config) => {
  const token =
    localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function saveSession(token, user, rememberMe) {
  clearSession();
  const storage = rememberMe ? localStorage : sessionStorage;
  if (token) storage.setItem(TOKEN_KEY, token);
  if (user) storage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

export const authService = {
  /**
   * Register a new student account.
   */
  async register(formData) {
    const response = await api.post('/register', formData);
    return response.data;
  },

  /**
   * Log in an existing student and store authenticated session.
   */
  async login({ email, password, rememberMe = false }) {
    const response = await api.post('/login', { email, password, rememberMe });
    if (response.data?.success) {
      saveSession(response.data.token, response.data.user, rememberMe);
    }
    return response.data;
  },

  /**
   * Verify current JWT session and fetch authenticated student's profile.
   */
  async getProfile() {
    const response = await api.get('/me');
    return response.data;
  },

  /**
   * Log out the student by clearing HttpOnly cookie and browser session storage.
   */
  async logout() {
    try {
      await api.post('/logout');
    } finally {
      clearSession();
    }
  },

  getStoredUser() {
    const raw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  clearSession,
};

export default authService;
