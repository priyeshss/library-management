const express = require('express');
const router = express.Router();

const {
  addBook,
  getBooks,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

const { protect, adminOnly } = require('../middleware/authMiddleware');

// Routes
router.post('/', protect, adminOnly, addBook);      // Add book
router.get('/', protect, getBooks);                 // Get all books
router.put('/:id', protect, adminOnly, updateBook); // Update
router.delete('/:id', protect, adminOnly, deleteBook); // Delete

module.exports = router;