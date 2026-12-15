import React from 'react';

/**
 * Footer Component
 * Consistent BookNest footer matching previous experiments.
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>Your campus. Your books. Your community.</p>
        <p>&copy; {new Date().getFullYear()} BookNest – Experiment 5 (Form Validation &amp; Error Handling)</p>
      </div>
    </footer>
  );
}

export default Footer;
