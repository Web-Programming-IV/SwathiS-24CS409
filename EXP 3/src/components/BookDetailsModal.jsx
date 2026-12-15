import React, { useEffect } from 'react';

/**
 * BookDetailsModal Component
 * Displays full details for a selected book when clicking "View Details".
 */
function BookDetailsModal({ book, onClose }) {
  // Close modal when Escape key is pressed
  useEffect(() => {
    if (!book) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [book, onClose]);

  if (!book) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${book.title}`}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close book details"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="modal-cover-pane">
          <img
            src={book.image || '/images/algorithms.svg'}
            alt={`${book.title} cover`}
          />
        </div>

        <div className="modal-body-pane">
          <span className="book-category">{book.category}</span>
          <h2 className="book-title" style={{ fontSize: '1.45rem' }}>
            {book.title}
          </h2>
          <p className="book-author" style={{ marginBottom: 4 }}>
            by <strong>{book.author}</strong>
          </p>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
            {book.description || 'Well-maintained academic book listed by a college student.'}
          </p>

          <ul className="modal-meta-list">
            <li>
              <strong>Price:</strong> ₹{book.price}
            </li>
            <li>
              <strong>Condition:</strong> {book.condition}
            </li>
            <li>
              <strong>Subject:</strong> {book.subject || book.category}
            </li>
            <li>
              <strong>Status:</strong> {book.status}
            </li>
            <li>
              <strong>Seller:</strong> {book.sellerName || 'Student Seller'}
            </li>
            <li>
              <strong>College:</strong> {book.collegeName}
            </li>
          </ul>

          <div style={{ marginTop: 'auto', paddingTop: 8 }}>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailsModal;
