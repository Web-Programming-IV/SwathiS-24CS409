import React, { useState, useRef, useEffect } from 'react';
import FormInput from '../components/FormInput';

// Dropdown options required by BookNest Experiment 5
export const CATEGORIES = [
  'Computer Science',
  'Mathematics',
  'Electronics',
  'Mechanical',
  'Electrical',
  'Other',
];

export const CONDITIONS = ['New', 'Like New', 'Good', 'Acceptable'];

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
export const ACCEPTED_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp)$/i;
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM_VALUES = {
  title: '',
  author: '',
  subject: '',
  category: '',
  description: '',
  price: '',
  condition: '',
  sellerName: '',
  collegeName: '',
  email: '',
};

/**
 * Validates a single field and returns an error string (or '' if valid).
 * Exported so every validation rule can also be tested independently.
 */
export function validateSingleField(name, value, imageFile = null) {
  switch (name) {
    case 'title':
      if (!String(value || '').trim()) {
        return 'Book title is required.';
      }
      return '';

    case 'author':
      if (!String(value || '').trim()) {
        return 'Author name is required.';
      }
      return '';

    case 'subject':
      if (!String(value || '').trim()) {
        return 'Subject is required.';
      }
      return '';

    case 'category':
      if (!CATEGORIES.includes(value)) {
        return 'Please select a book category.';
      }
      return '';

    case 'description': {
      const trimmed = String(value || '').trim();
      if (!trimmed) {
        return 'Description is required.';
      }
      if (trimmed.length < 10) {
        return 'Description must contain at least 10 characters.';
      }
      return '';
    }

    case 'price': {
      if (value === '' || value === null || value === undefined) {
        return 'Price is required.';
      }
      const numericPrice = Number(value);
      if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
        return 'Price must be greater than zero.';
      }
      return '';
    }

    case 'condition':
      if (!CONDITIONS.includes(value)) {
        return 'Please select the book condition.';
      }
      return '';

    case 'sellerName':
      if (!String(value || '').trim()) {
        return 'Seller name is required.';
      }
      return '';

    case 'collegeName':
      if (!String(value || '').trim()) {
        return 'College name is required.';
      }
      return '';

    case 'email': {
      const trimmedEmail = String(value || '').trim();
      if (!trimmedEmail) {
        return 'Email address is required.';
      }
      if (!EMAIL_PATTERN.test(trimmedEmail)) {
        return 'Please enter a valid email address (e.g., student@college.edu).';
      }
      return '';
    }

    case 'image': {
      if (!imageFile) {
        return 'Please upload a book cover image (JPG, JPEG, PNG, or WEBP).';
      }
      const hasValidType = ACCEPTED_IMAGE_TYPES.includes(
        String(imageFile.type || '').toLowerCase()
      );
      const hasValidExtension = ACCEPTED_IMAGE_EXTENSIONS.test(imageFile.name || '');

      if (!hasValidType || !hasValidExtension) {
        return 'Invalid image format. Only JPG, JPEG, PNG, or WEBP files are allowed.';
      }
      if (imageFile.size > MAX_IMAGE_SIZE_BYTES) {
        return 'Image size must not exceed 5 MB.';
      }
      return '';
    }

    default:
      return '';
  }
}

/**
 * Validates all 11 fields of the Book Listing Form and returns an errors map.
 */
export function validateBookForm(values, imageFile) {
  const fieldsToCheck = [...Object.keys(INITIAL_FORM_VALUES), 'image'];
  const errors = {};

  fieldsToCheck.forEach((field) => {
    const errorMsg = validateSingleField(field, values[field], imageFile);
    if (errorMsg) {
      errors[field] = errorMsg;
    }
  });

  return errors;
}

/**
 * SellBook Page ("List Your Book")
 * Demonstrates controlled React forms, validation rules, error handling,
 * image preview, and form reset behavior.
 */
function SellBook() {
  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [unexpectedError, setUnexpectedError] = useState('');
  const [submittedListing, setSubmittedListing] = useState(null);

  const fileInputRef = useRef(null);

  // Revoke previous object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (imagePreviewUrl && imagePreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  // Handle text, number, email, textarea, and select changes
  const handleFieldChange = (event) => {
    const { name, value } = event.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Re-check this field when it currently has an error so the message clears as soon as corrected
    if (errors[name]) {
      const nextError = validateSingleField(name, value, imageFile);
      setErrors((prev) => {
        const updated = { ...prev };
        if (nextError) {
          updated[name] = nextError;
        } else {
          delete updated[name];
        }
        return updated;
      });
    }
  };

  // Handle image selection, format/size validation, and preview generation
  const handleImageChange = (event) => {
    setUnexpectedError('');

    try {
      const selectedFile = event.target.files?.[0] || null;
      setImageFile(selectedFile);

      if (imagePreviewUrl && imagePreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreviewUrl);
      }

      if (!selectedFile) {
        setImagePreviewUrl('');
        setErrors((prev) => ({
          ...prev,
          image: validateSingleField('image', '', null),
        }));
        return;
      }

      const imageError = validateSingleField('image', '', selectedFile);
      if (imageError) {
        setImagePreviewUrl('');
        setErrors((prev) => ({ ...prev, image: imageError }));
        return;
      }

      // Valid image selected: clear image error and build preview URL
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated.image;
        return updated;
      });

      const previewUrl = URL.createObjectURL(selectedFile);
      setImagePreviewUrl(previewUrl);
    } catch {
      setImagePreviewUrl('');
      setUnexpectedError(
        'Something went wrong while reading your selected image. Please try another file.'
      );
    }
  };

  // Helper to convert an image file to a Data URL for MongoDB persistence
  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });

  // Validate all fields on submit and save to EXP 2 MongoDB REST API
  const handleSubmit = async (event) => {
    event.preventDefault();
    setUnexpectedError('');

    try {
      const validationErrors = validateBookForm(formValues, imageFile);

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        setSubmittedListing(null);
        return;
      }

      const imageDataUrl = imageFile ? await readFileAsDataUrl(imageFile) : '';

      const payload = {
        title: formValues.title.trim(),
        author: formValues.author.trim(),
        subject: formValues.subject.trim(),
        category: formValues.category,
        description: formValues.description.trim(),
        price: Number(formValues.price),
        condition: formValues.condition,
        sellerName: formValues.sellerName.trim(),
        sellerEmail: formValues.email.trim(),
        collegeName: formValues.collegeName.trim(),
        image: imageDataUrl,
        status: 'Available',
        exchangeAvailable: true,
      };

      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setSubmittedListing(null);
        setUnexpectedError(
          data.message || 'Unable to save book listing to the database.'
        );
        return;
      }

      // All fields valid & persisted in MongoDB: show submission preview
      setErrors({});
      setSubmittedListing({
        ...payload,
        email: payload.sellerEmail,
        imageName: imageFile?.name || 'book-cover',
        imageUrl: imagePreviewUrl || imageDataUrl,
      });
    } catch {
      setSubmittedListing(null);
      setUnexpectedError(
        'Could not connect to the Books API server (EXP 2 on port 5001). Please make sure EXP 2 is running.'
      );
    }
  };

  // Reset form, errors, and file input to list another book
  const handleResetForm = () => {
    if (imagePreviewUrl && imagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreviewUrl);
    }

    setFormValues(INITIAL_FORM_VALUES);
    setImageFile(null);
    setImagePreviewUrl('');
    setErrors({});
    setUnexpectedError('');
    setSubmittedListing(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const hasValidationErrors = Object.keys(errors).length > 0;

  return (
    <div id="top">
      {/* Page Banner */}
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">BookNest Marketplace</span>
          <h1 className="page-title">List Your Book</h1>
          <p className="page-subtitle">
            Share your academic textbooks with students across campuses. Complete
            all required details below so buyers know exactly what you are offering.
          </p>
        </div>
      </section>

      <section id="list-book-form" className="sell-section">
        <div className="container">
          {/* Graceful Unexpected Error Alert */}
          {unexpectedError && (
            <div className="alert-banner error" role="alert">
              {unexpectedError}
            </div>
          )}

          {/* Conditional Rendering: Submitted Book Preview vs Form */}
          {submittedListing ? (
            <div className="submitted-card">
              <div className="alert-banner success" role="status">
                <strong>Your book listing has been submitted successfully!</strong>
              </div>

              <h2 className="form-section-title">Submitted Book Preview</h2>
              <p className="form-section-desc">
                Review how your textbook listing appears to fellow students on BookNest.
              </p>

              <div className="submitted-grid">
                <div>
                  <img
                    src={submittedListing.imageUrl}
                    alt={`${submittedListing.title} cover preview`}
                    className="submitted-cover"
                  />
                </div>

                <div>
                  <span className="eyebrow">{submittedListing.category}</span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.6rem',
                      color: 'var(--color-primary)',
                      marginBottom: 4,
                    }}
                  >
                    {submittedListing.title}
                  </h3>
                  <p style={{ color: 'var(--color-text-muted)', marginBottom: 12 }}>
                    by <strong>{submittedListing.author}</strong>
                  </p>
                  <p style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {submittedListing.description}
                  </p>

                  <div className="submitted-meta">
                    <div className="meta-pill">
                      <strong>Price</strong>
                      ₹{submittedListing.price}
                    </div>
                    <div className="meta-pill">
                      <strong>Condition</strong>
                      {submittedListing.condition}
                    </div>
                    <div className="meta-pill">
                      <strong>Subject</strong>
                      {submittedListing.subject}
                    </div>
                    <div className="meta-pill">
                      <strong>Seller</strong>
                      {submittedListing.sellerName}
                    </div>
                    <div className="meta-pill">
                      <strong>College</strong>
                      {submittedListing.collegeName}
                    </div>
                    <div className="meta-pill">
                      <strong>Contact Email</strong>
                      {submittedListing.email}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleResetForm}
              >
                List Another Book
              </button>
            </div>
          ) : (
            <div className="sell-layout">
              {/* Book Listing Form Card */}
              <div className="form-card">
                <h2 className="form-section-title">Book Details</h2>
                <p className="form-section-desc">
                  All fields marked with * are validated before submission.
                </p>

                {hasValidationErrors && (
                  <div className="alert-banner error" role="alert">
                    Please fix the highlighted fields below before submitting your
                    book listing.
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid-2">
                    <FormInput
                      label="Book Title"
                      name="title"
                      value={formValues.title}
                      onChange={handleFieldChange}
                      placeholder="e.g., Introduction to Algorithms"
                      error={errors.title}
                    />

                    <FormInput
                      label="Author Name"
                      name="author"
                      value={formValues.author}
                      onChange={handleFieldChange}
                      placeholder="e.g., Thomas H. Cormen"
                      error={errors.author}
                    />
                  </div>

                  <div className="form-grid-2">
                    <FormInput
                      label="Subject"
                      name="subject"
                      value={formValues.subject}
                      onChange={handleFieldChange}
                      placeholder="e.g., Data Structures & Algorithms"
                      error={errors.subject}
                    />

                    <FormInput
                      label="Category"
                      name="category"
                      type="select"
                      value={formValues.category}
                      onChange={handleFieldChange}
                      options={CATEGORIES}
                      placeholder="Select a category"
                      error={errors.category}
                    />
                  </div>

                  <FormInput
                    label="Description"
                    name="description"
                    type="textarea"
                    rows={4}
                    value={formValues.description}
                    onChange={handleFieldChange}
                    placeholder="Describe the edition, highlights, or notes included (minimum 10 characters)..."
                    hint="Minimum 10 characters required."
                    error={errors.description}
                  />

                  <div className="form-grid-2">
                    <FormInput
                      label="Price (₹)"
                      name="price"
                      type="number"
                      min="1"
                      step="1"
                      value={formValues.price}
                      onChange={handleFieldChange}
                      placeholder="e.g., 450"
                      error={errors.price}
                    />

                    <FormInput
                      label="Condition"
                      name="condition"
                      type="select"
                      value={formValues.condition}
                      onChange={handleFieldChange}
                      options={CONDITIONS}
                      placeholder="Select book condition"
                      error={errors.condition}
                    />
                  </div>

                  <div className="form-grid-2">
                    <FormInput
                      label="Seller Name"
                      name="sellerName"
                      value={formValues.sellerName}
                      onChange={handleFieldChange}
                      placeholder="e.g., Swathi S"
                      error={errors.sellerName}
                    />

                    <FormInput
                      label="College Name"
                      name="collegeName"
                      value={formValues.collegeName}
                      onChange={handleFieldChange}
                      placeholder="e.g., Hindusthan Institute of Technology"
                      error={errors.collegeName}
                    />
                  </div>

                  <div className="form-grid-2">
                    <FormInput
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formValues.email}
                      onChange={handleFieldChange}
                      placeholder="you@college.edu"
                      error={errors.email}
                    />

                    <FormInput
                      label="Book Cover Image"
                      name="image"
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                      fileInputRef={fileInputRef}
                      hint="Accepted formats: JPG, JPEG, PNG, WEBP (Max 5 MB)."
                      error={errors.image}
                    />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      Submit Listing
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={handleResetForm}
                    >
                      Reset Form
                    </button>
                  </div>
                </form>
              </div>

              {/* Right Sidebar: Guidelines & Live Cover Image Preview */}
              <aside className="sidebar-card" aria-label="Listing Guidelines and Image Preview">
                <h3 className="sidebar-title">Listing Guidelines</h3>
                <ul className="guidelines-list">
                  <li>Enter the exact textbook title and author name.</li>
                  <li>Write at least 10 characters describing condition.</li>
                  <li>Set a fair student price greater than ₹0.</li>
                  <li>Upload a clear JPG, PNG, or WEBP cover under 5 MB.</li>
                </ul>

                <div className="image-preview-box">
                  <span className="eyebrow" style={{ marginBottom: 4 }}>
                    Cover Preview
                  </span>
                  {imagePreviewUrl ? (
                    <>
                      <img
                        src={imagePreviewUrl}
                        alt="Selected book cover preview"
                        className="image-preview-img"
                      />
                      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                        {imageFile?.name}
                      </p>
                    </>
                  ) : (
                    <div className="image-placeholder">
                      Select a JPG, PNG, or WEBP book cover to preview it here.
                    </div>
                  )}
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default SellBook;
