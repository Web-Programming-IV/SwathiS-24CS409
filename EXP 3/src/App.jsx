import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ExploreBooks from './pages/ExploreBooks';
import SellBook from './pages/SellBook';
import ExchangeBooks from './pages/ExchangeBooks';
import Login from './pages/Login';
import Register from './pages/Register';
import { initialBooks } from './data/books';

/**
 * Scrolls back to the top and updates the browser tab title on route changes.
 */
function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const pageTitles = {
      '/': 'BookNest | Find Your Next Chapter',
      '/explore': 'Explore Books | BookNest',
      '/sell': 'Sell Books | BookNest',
      '/exchange': 'Exchange Books | BookNest',
      '/login': 'Login | BookNest',
      '/register': 'Register | BookNest',
    };

    document.title = pageTitles[pathname] || 'BookNest | Student Book Marketplace';
  }, [pathname]);

  return null;
}

/**
 * App Component (EXP 3 connected to EXP 2 Books API & EXP 4 Auth API)
 */
function App() {
  const [books, setBooks] = useState(initialBooks);
  const [currentUser, setCurrentUser] = useState(null);

  // Fetch live books from EXP 2 (/api/books) and verify active JWT session from EXP 4 (/api/auth/me)
  useEffect(() => {
    const fetchLiveBooks = async () => {
      try {
        const res = await fetch('/api/books');
        const data = await res.json();
        if (res.ok && data?.success && Array.isArray(data.data) && data.data.length > 0) {
          const normalized = data.data.map((book) => ({
            ...book,
            id: book._id || book.id,
            image: book.image || '/images/algorithms.svg',
            exchangeAvailable: book.exchangeAvailable ?? true,
          }));
          setBooks(normalized);
        }
      } catch {
        // Fallback to initialBooks if EXP 2 server is not running
      }
    };

    const verifySession = async () => {
      try {
        const token =
          localStorage.getItem('booknest_auth_token') ||
          sessionStorage.getItem('booknest_auth_token');
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const res = await fetch('/api/auth/me', {
          credentials: 'include',
          headers,
        });
        const data = await res.json();
        if (res.ok && data?.success && data.user) {
          setCurrentUser(data.user);
        }
      } catch {
        // User not logged in or EXP 4 server offline
      }
    };

    fetchLiveBooks();
    verifySession();
  }, []);

  const handleAddBook = (newBook) => {
    setBooks((prevBooks) => [newBook, ...prevBooks]);
  };

  const handleUpdateBook = (updatedBook) => {
    setBooks((prevBooks) =>
      prevBooks.map((b) =>
        b.id === updatedBook.id || b._id === updatedBook._id ? { ...b, ...updatedBook } : b
      )
    );
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch {
      // Ignore network errors on logout
    }
    localStorage.removeItem('booknest_auth_token');
    localStorage.removeItem('booknest_auth_user');
    sessionStorage.removeItem('booknest_auth_token');
    sessionStorage.removeItem('booknest_auth_user');
    setCurrentUser(null);
  };

  return (
    <div className="app-shell">
      <RouteEffects />
      <Navbar currentUser={currentUser} onLogout={handleLogout} />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home books={books} />} />
          <Route path="/explore" element={<ExploreBooks books={books} />} />
          <Route
            path="/sell"
            element={<SellBook onAddBook={handleAddBook} currentUser={currentUser} />}
          />
          <Route
            path="/exchange"
            element={<ExchangeBooks books={books} onUpdateBook={handleUpdateBook} />}
          />
          <Route
            path="/login"
            element={<Login onLoginSuccess={(user) => setCurrentUser(user)} />}
          />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Home books={books} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
