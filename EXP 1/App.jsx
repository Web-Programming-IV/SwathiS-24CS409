import React from 'react';
import LoginForm from './LoginForm';

/**
 * App Component
 * Renders the BookNest Login Page featuring the official warm bookstore branding,
 * custom book-themed illustration, LoginForm component, and campus footer.
 */
function App() {
  return (
    <div className="login-page">
      <main className="login-shell">
        {/* Left Panel: BookNest Branding & Book Illustration */}
        <section className="brand-panel" aria-label="BookNest Branding">
          <div className="brand-header">
            <div className="brand-logo-box" aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                <path d="M8 7h6" />
                <path d="M8 11h8" />
              </svg>
            </div>
            <div>
              <div className="brand-name">BookNest</div>
              <div className="brand-tag">Student Book Marketplace</div>
            </div>
          </div>

          {/* Warm Academic Book Stack & Open Book Illustration */}
          <div className="illustration-wrapper">
            <svg
              className="book-illustration"
              viewBox="0 0 360 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Illustration of stacked academic books and an open book"
            >
              {/* Soft warm backdrop circle */}
              <circle cx="180" cy="140" r="118" fill="#FFFCF8" fillOpacity="0.85" />
              <circle
                cx="180"
                cy="140"
                r="102"
                stroke="#B77B57"
                strokeOpacity="0.28"
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Bottom stacked textbook */}
              <rect x="64" y="198" width="232" height="34" rx="8" fill="#70452F" />
              <rect x="74" y="205" width="212" height="20" rx="5" fill="#F5EEE5" />
              <rect x="64" y="198" width="28" height="34" rx="6" fill="#38271D" />
              <line x1="108" y1="215" x2="238" y2="215" stroke="#B77B57" strokeWidth="3" strokeLinecap="round" />

              {/* Middle stacked textbook */}
              <rect x="82" y="162" width="196" height="32" rx="8" fill="#B77B57" />
              <rect x="92" y="168" width="176" height="20" rx="5" fill="#FFFCF8" />
              <rect x="246" y="162" width="32" height="32" rx="6" fill="#70452F" />
              <line x1="112" y1="178" x2="218" y2="178" stroke="#70452F" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />

              {/* Top open book */}
              <path
                d="M90 100C90 92 96 86 104 86H172C176 86 180 90 180 95V156C180 151 174 148 168 148H102C95 148 90 142 90 135V100Z"
                fill="#FFFCF8"
                stroke="#70452F"
                strokeWidth="3"
              />
              <path
                d="M270 100C270 92 264 86 256 86H188C184 86 180 90 180 95V156C180 151 186 148 192 148H258C265 148 270 142 270 135V100Z"
                fill="#F5EEE5"
                stroke="#70452F"
                strokeWidth="3"
              />

              {/* Page lines */}
              <line x1="110" y1="106" x2="160" y2="106" stroke="#B77B57" strokeWidth="3" strokeLinecap="round" />
              <line x1="110" y1="119" x2="154" y2="119" stroke="#70452F" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="110" y1="131" x2="148" y2="131" stroke="#70452F" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />

              <line x1="200" y1="106" x2="250" y2="106" stroke="#B77B57" strokeWidth="3" strokeLinecap="round" />
              <line x1="200" y1="119" x2="244" y2="119" stroke="#70452F" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="200" y1="131" x2="236" y2="131" stroke="#70452F" strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />

              {/* Bookmark ribbon */}
              <path d="M214 86V62L224 70L234 62V86H214Z" fill="#B77B57" />

              {/* Warm floating sparkles */}
              <circle cx="72" cy="76" r="5" fill="#B77B57" fillOpacity="0.55" />
              <circle cx="292" cy="82" r="7" fill="#70452F" fillOpacity="0.25" />
              <circle cx="298" cy="144" r="4" fill="#B77B57" fillOpacity="0.6" />
            </svg>
          </div>

          <div className="brand-quote">
            <div className="brand-quote-title">Share Knowledge Across Campuses</div>
            <p className="brand-quote-text">
              Buy, sell, and exchange verified academic textbooks with fellow
              students—making every semester lighter on your wallet.
            </p>
          </div>
        </section>

        {/* Right Panel: Login Form */}
        <LoginForm />
      </main>

      {/* Required Footer */}
      <footer className="login-footer">
        Your campus. Your books. Your community.
      </footer>
    </div>
  );
}

export default App;
