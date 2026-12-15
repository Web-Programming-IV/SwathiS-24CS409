import React, { useState, useEffect } from 'react';
import { bookCategories, bookConditions } from '../data/books';

const coverOptions = [
  { label: 'Computer Science – Algorithms', value: '/images/algorithms.svg' },
  { label: 'Computer Science – Clean Code', value: '/images/clean-code.svg' },
  { label: 'Mathematics – Discrete Math', value: '/images/discrete-math.svg' },
  { label: 'Electronics – Digital Design', value: '/images/digital-design.svg' },
  { label: 'Mechanical – Thermodynamics', value: '/images/thermodynamics.svg' },
  { label: 'Electrical – Basic Electrical', value: '/images/basic-electrical.svg' },
];

/**
 * SellBook Page (EXP 3)
 * Uses EXP 5 validation rules and saves new listings to EXP 2 MongoDB REST API (/api/books).
 */
function SellBook({ onAddBook, currentUser }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    subject: '',
    description: '',
    price: '',
    condition: 'Good',
    collegeName: currentUser?.collegeName || '',
    sellerName: currentUser?.fullName || '',
    sellerEmail: currentUser?.email || '',
    image: '/images/algorithms.svg',
    category: 'Computer Science',
  });

  const [submittedBookTitle, setSubmittedBookTitle] = useState('');
  const [formNotice, setFormNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill seller info when authenticated student logs in
  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        sellerName: prev.sellerName || currentUser.fullName || '',
        collegeName: prev.collegeName || currentUser.collegeName || '',
        sellerEmail: prev.sellerEmail || currentUser.email || '',
      }));
    }
  }, [currentUser]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormNotice('');
    setSubmittedBookTitle('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.title.trim() || !formData.author.trim() || !formData.subject.trim()) {
      setFormNotice('Book title, author, and subject are required.');
      return;
    }
    if (formData.description.trim().length < 10) {
      setFormNotice('Description must contain at least 10 characters.');
      return;
    }
    if (!formData.price || Number(formData.price) <= 0) {
      setFormNotice('Price must be greater than zero.');
      return;
    }
    if (!formData.sellerName.trim() || !formData.collegeName.trim()) {
      setFormNotice('Seller name and college name are required.');
      return;
    }
    if (formData.sellerEmail.trim() && !emailRegex.test(formData.sellerEmail.trim())) {
      setFormNotice('Please enter a valid seller email address.');
      return;
    }

    const payload = {
      title: formData.title.trim(),
      author: formData.author.trim(),
      subject: formData.subject.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      condition: formData.condition,
      sellerName: formData.sellerName.trim(),
      sellerEmail: formData.sellerEmail.trim(),
      collegeName: formData.collegeName.trim(),
      image: formData.image.trim() || '/images/algorithms.svg',
      category: formData.category,
      status: 'Available',
      exchangeAvailable: true,
    };

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        setFormNotice(data.message || 'Unable to save book listing.');
        return;
      }

      if (onAddBook && data.data) {
        onAddBook({
          ...data.data,
          id: data.data._id,
          exchangeAvailable: data.data.exchangeAvailable ?? true,
        });
      }

      setSubmittedBookTitle(payload.title);
      setFormData((prev) => ({
        ...prev,
        title: '',
        author: '',
        subject: '',
        description: '',
        price: '',
        condition: 'Good',
      }));
    } catch {
      setFormNotice(
        'Cannot reach Books API server (EXP 2 on port 5001). Please start EXP 2 server first.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Pass Knowledge Forward</span>
          <h1 className="page-banner-title">Sell Books on BookNest</h1>
          <p className="page-banner-desc">
            List textbooks you have completed—saved directly to MongoDB via the
            EXP 2 Books API.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 42 }}>
        <div className="container sell-layout">
          <div className="form-card">
            {submittedBookTitle && (
              <div className="banner-alert success" role="status">
                <strong>Success!</strong> &ldquo;{submittedBookTitle}&rdquo; has been
                saved to MongoDB and added to <strong>Explore Books</strong>.
              </div>
            )}

            {formNotice && (
              <div className="banner-alert error" role="alert">
                {formNotice}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="title" className="field-label">Book Title *</label>
                  <input id="title" name="title" type="text" className="field-control" placeholder="e.g., Operating System Concepts" value={formData.title} onChange={handleChange} />
                </div>

                <div className="field-group">
                  <label htmlFor="author" className="field-label">Author *</label>
                  <input id="author" name="author" type="text" className="field-control" placeholder="e.g., Abraham Silberschatz" value={formData.author} onChange={handleChange} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="subject" className="field-label">Subject *</label>
                  <input id="subject" name="subject" type="text" className="field-control" placeholder="e.g., Operating Systems" value={formData.subject} onChange={handleChange} />
                </div>

                <div className="field-group">
                  <label htmlFor="category" className="field-label">Department / Category</label>
                  <select id="category" name="category" className="field-control" value={formData.category} onChange={handleChange}>
                    {bookCategories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="description" className="field-label">Description * (min 10 chars)</label>
                <textarea id="description" name="description" rows="3" className="field-control" placeholder="Share edition details, notes included, or condition highlights..." value={formData.description} onChange={handleChange} />
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="price" className="field-label">Price (₹) *</label>
                  <input id="price" name="price" type="number" min="1" className="field-control" placeholder="e.g., 350" value={formData.price} onChange={handleChange} />
                </div>

                <div className="field-group">
                  <label htmlFor="condition" className="field-label">Book Condition</label>
                  <select id="condition" name="condition" className="field-control" value={formData.condition} onChange={handleChange}>
                    {bookConditions.map((cond) => (
                      <option key={cond} value={cond}>{cond}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="sellerName" className="field-label">Seller Name *</label>
                  <input id="sellerName" name="sellerName" type="text" className="field-control" placeholder="e.g., Swathi S" value={formData.sellerName} onChange={handleChange} />
                </div>

                <div className="field-group">
                  <label htmlFor="collegeName" className="field-label">College Name *</label>
                  <input id="collegeName" name="collegeName" type="text" className="field-control" placeholder="e.g., Hindusthan Institute of Technology" value={formData.collegeName} onChange={handleChange} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="sellerEmail" className="field-label">Seller Email</label>
                  <input id="sellerEmail" name="sellerEmail" type="email" className="field-control" placeholder="you@college.edu" value={formData.sellerEmail} onChange={handleChange} />
                </div>

                <div className="field-group">
                  <label htmlFor="image" className="field-label">Book Cover Image</label>
                  <select id="image" name="image" className="field-control" value={formData.image} onChange={handleChange}>
                    {coverOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
                {isSubmitting ? 'Saving to BookNest...' : 'Submit Book'}
              </button>
            </form>
          </div>

          <aside className="sell-preview-card" aria-label="Live Listing Preview">
            <span className="section-eyebrow">Live Preview</span>
            <h3 className="book-title" style={{ marginBottom: 6 }}>
              {formData.title.trim() || 'Your Book Title'}
            </h3>
            <p className="book-author" style={{ marginBottom: 10 }}>
              by {formData.author.trim() || 'Author Name'}
            </p>
            <img src={formData.image} alt="Selected book cover preview" className="sell-preview-cover" />
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 8 }}>
              <strong>Subject:</strong> {formData.subject.trim() || formData.category}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 8 }}>
              <strong>Condition:</strong> {formData.condition}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 10 }}>
              <strong>College:</strong> {formData.collegeName.trim() || 'Your College Campus'}
            </p>
            <div className="book-price">₹{formData.price || '0'}</div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default SellBook;
