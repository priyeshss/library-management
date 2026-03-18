const Book = require('../models/Book');

// ADD BOOK (Admin)
exports.addBook = async (req, res) => {
  try {
    const { title, author, category, quantity } = req.body;

    const book = new Book({
      title,
      author,
      category,
      quantity,
      availableQuantity: quantity
    });

    await book.save();

    res.status(201).json({ message: 'Book added successfully', book });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL BOOKS
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.json(books);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE BOOK (Admin)
exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findByIdAndUpdate(id, req.body, {
      new: true
    });

    res.json({ message: 'Book updated', book });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE BOOK (Admin)
exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    await Book.findByIdAndDelete(id);

    res.json({ message: 'Book deleted' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

