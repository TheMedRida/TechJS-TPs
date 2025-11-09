const express = require('express');
const router = express.Router();

// Mock books data
const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
  { id: 3, title: '1984', author: 'George Orwell', year: 1949 },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813 },
  { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937 }
];

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};

// Books page - protected route
router.get('/', isAuthenticated, (req, res) => {
  res.render('books', { 
    user: req.user,
    books: books 
  });
});

module.exports = router;