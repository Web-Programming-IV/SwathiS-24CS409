const mongoose = require('mongoose');

/**
 * Book Schema for the BookNest student marketplace.
 * Stored in the "books" collection inside the "booknest" database.
 */
const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Book title is required.'],
      trim: true,
      minlength: [2, 'Book title must be at least 2 characters long.'],
    },
    author: {
      type: String,
      required: [true, 'Book author is required.'],
      trim: true,
    },
    subject: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    price: {
      type: Number,
      required: [true, 'Book price is required.'],
      validate: {
        validator: function (value) {
          return typeof value === 'number' && Number.isFinite(value) && value > 0;
        },
        message: 'Price must be a positive number greater than 0.',
      },
    },
    condition: {
      type: String,
      trim: true,
      enum: {
        values: ['New', 'Like New', 'Very Good', 'Good', 'Fair', 'Acceptable', 'Used'],
        message:
          'Condition must be one of: New, Like New, Very Good, Good, Fair, Acceptable, Used.',
      },
      default: 'Good',
    },
    sellerName: {
      type: String,
      trim: true,
      default: '',
    },
    sellerEmail: {
      type: String,
      trim: true,
      default: '',
    },
    collegeName: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      trim: true,
      enum: {
        values: ['Available', 'Reserved', 'Sold', 'Exchanged'],
        message: 'Status must be one of: Available, Reserved, Sold, Exchanged.',
      },
      default: 'Available',
    },
    exchangeAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    // Automatically manages createdAt and updatedAt fields
    timestamps: true,
    // Explicitly name the MongoDB collection "books"
    collection: 'books',
  }
);

module.exports = mongoose.model('Book', bookSchema);
