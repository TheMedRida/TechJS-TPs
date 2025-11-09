import express from 'express';
import BookModel, { IBookDocument } from '../models/BookModel';
import { Book, BookStatus, BookFormat } from '../models/Book';

const router = express.Router();

// Get all books with statistics
router.get('/books', async (req, res) => {
  try {
    const books = await BookModel.find().sort({ createdAt: -1 });
    
    // Calculate statistics
    const totalBooks = books.length;
    const finishedBooks = books.filter(book => book.finished).length;
    const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
    const totalPagesRead = books.reduce((sum, book) => sum + book.pagesRead, 0);
    const overallPercentage = totalPages > 0 ? Math.round((totalPagesRead / totalPages) * 100) : 0;

    res.render('books', {
      books,
      statistics: {
        totalBooks,
        finishedBooks,
        totalPages,
        totalPagesRead,
        overallPercentage
      }
    });
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).render('error', { error: 'Failed to fetch books' });
  }
});

// Show add book form
router.get('/books/add', (req, res) => {
  res.render('add-book', { 
    bookStatuses: Object.values(BookStatus),
    bookFormats: Object.values(BookFormat),
    error: null 
  });
});

// Add new book
router.post('/books/add', async (req, res) => {
  try {
    const { title, author, pages, status, price, pagesRead, format, suggestedBy } = req.body;

    // Create book instance for validation
    const bookInstance = new Book(
      title,
      author,
      parseInt(pages),
      status as BookStatus,
      parseFloat(price),
      parseInt(pagesRead),
      format as BookFormat,
      suggestedBy
    );

    // Create and save to database
    const newBook = new BookModel({
      title: bookInstance.title,
      author: bookInstance.author,
      pages: bookInstance.pages,
      status: bookInstance.status,
      price: bookInstance.price,
      pagesRead: bookInstance.pagesRead,
      format: bookInstance.format,
      suggestedBy: bookInstance.suggestedBy,
      finished: bookInstance.finished
    });

    await newBook.save();
    res.redirect('/books');
  } catch (error) {
    console.error('Error adding book:', error);
    res.render('add-book', { 
      bookStatuses: Object.values(BookStatus),
      bookFormats: Object.values(BookFormat),
      error: 'Failed to add book. Please check your input.' 
    });
  }
});

// Update pages read
router.post('/books/:id/pages', async (req, res) => {
  try {
    const { pagesRead } = req.body;
    const book = await BookModel.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    book.pagesRead = parseInt(pagesRead);
    await book.save();
    
    res.redirect('/books');
  } catch (error) {
    console.error('Error updating pages:', error);
    res.status(500).redirect('/books');
  }
});

// Delete book
router.post('/books/:id/delete', async (req, res) => {
  try {
    await BookModel.findByIdAndDelete(req.params.id);
    res.redirect('/books');
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).redirect('/books');
  }
});

export default router;