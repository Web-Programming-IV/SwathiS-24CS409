const express = require('express');
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');

const router = express.Router();

// Base route: /api/books
router.route('/').get(getAllBooks).post(createBook);

// Item route: /api/books/:id
router.route('/:id').get(getBookById).put(updateBook).delete(deleteBook);

module.exports = router;
