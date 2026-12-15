import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SellBook from './pages/SellBook';

/**
 * Root App Component
 * Combines the BookNest Navbar, SellBook validation page, and Footer.
 */
function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <SellBook />
      </main>
      <Footer />
    </div>
  );
}

export default App;
