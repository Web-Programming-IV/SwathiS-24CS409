const mongoose = require('mongoose');
const Book = require('../models/Book');

/**
 * Helper to build an Error object with an HTTP status code
 * so our centralized errorMiddleware can format it consistently.
 */
function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

/**
 * Helper to validate that a supplied price is a positive number (> 0).
 */
function isValidPositivePrice(value) {
  if (value === undefined || value === null || value === '' || typeof value === 'boolean') {
    return false;
  }
  const numericValue = Number(value);
  return Number.isFinite(numericValue) && numericValue > 0;
}

/**
 * @desc    Get all books from MongoDB
 * @route   GET /api/books
 * @access  Public
 */
const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    if (books.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        message: 'No books are currently listed on BookNest.',
        data: [],
      });
    }

    res.status(200).json({
      success: true,
      count: books.length,
      message: 'Books retrieved successfully.',
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single book by its MongoDB ObjectId
 * @route   GET /api/books/:id
 * @access  Public
 */
const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId before querying
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, `Invalid book ID format: "${id}".`));
    }

    const book = await Book.findById(id);

    if (!book) {
      return next(createHttpError(404, `Book with ID "${id}" was not found.`));
    }

    res.status(200).json({
      success: true,
      message: 'Book retrieved successfully.',
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add a new book to MongoDB
 * @route   POST /api/books
 * @access  Public (JWT authentication will be added in Experiment 4)
 */
const createBook = async (req, res, next) => {
  try {
    const {
      title,
      author,
      subject,
      description,
      price,
      condition,
      sellerName,
      sellerEmail,
      collegeName,
      image,
      category,
      status,
      exchangeAvailable,
    } = req.body || {};

    // Check required fields explicitly for clear feedback
    const missingFields = [];
    if (!title || !String(title).trim()) missingFields.push('title');
    if (!author || !String(author).trim()) missingFields.push('author');
    if (price === undefined || price === null || price === '') missingFields.push('price');

    if (missingFields.length > 0) {
      return next(
        createHttpError(
          400,
          `Missing required field(s): ${missingFields.join(', ')}.`
        )
      );
    }

    // Ensure price is a positive number
    if (!isValidPositivePrice(price)) {
      return next(
        createHttpError(400, 'Invalid price. Price must be a positive number greater than 0.')
      );
    }

    const newBook = await Book.create({
      title,
      author,
      subject,
      description,
      price: Number(price),
      condition,
      sellerName,
      sellerEmail,
      collegeName,
      image,
      category,
      status,
      exchangeAvailable,
    });

    res.status(201).json({
      success: true,
      message: 'Book added successfully to BookNest.',
      data: newBook,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing book by ID
 * @route   PUT /api/books/:id
 * @access  Public
 */
const updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, `Invalid book ID format: "${id}".`));
    }

    const updates = { ...(req.body || {}) };

    if (Object.keys(updates).length === 0) {
      return next(createHttpError(400, 'Please provide at least one field to update.'));
    }

    // Validate required fields if they are being updated to empty values
    if (updates.title !== undefined && !String(updates.title).trim()) {
      return next(createHttpError(400, 'Book title cannot be empty.'));
    }

    if (updates.author !== undefined && !String(updates.author).trim()) {
      return next(createHttpError(400, 'Book author cannot be empty.'));
    }

    // Validate price if included in the update payload
    if (updates.price !== undefined) {
      if (!isValidPositivePrice(updates.price)) {
        return next(
          createHttpError(400, 'Invalid price. Price must be a positive number greater than 0.')
        );
      }
      updates.price = Number(updates.price);
    }

    const updatedBook = await Book.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedBook) {
      return next(createHttpError(404, `Book with ID "${id}" was not found.`));
    }

    res.status(200).json({
      success: true,
      message: 'Book updated successfully.',
      data: updatedBook,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a book by ID
 * @route   DELETE /api/books/:id
 * @access  Public
 */
const deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(createHttpError(400, `Invalid book ID format: "${id}".`));
    }

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return next(createHttpError(404, `Book with ID "${id}" was not found.`));
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully.',
      data: deletedBook,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
