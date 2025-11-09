const express = require('express');
const passport = require('../config/passport'); // Import configured passport
const User = require('../models/User');
const router = express.Router();

// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};

// Home page
router.get('/', (req, res) => {
  res.render('index', { user: req.user });
});

// Registration page
router.get('/register', (req, res) => {
  // If user is already logged in, redirect to books
  if (req.isAuthenticated()) {
    return res.redirect('/books');
  }
  res.render('register', { error: null });
});

// Handle registration
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;
    
    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      return res.render('register', { error: 'All fields are required' });
    }
    
    if (password !== confirmPassword) {
      return res.render('register', { error: 'Passwords do not match' });
    }
    
    if (password.length < 6) {
      return res.render('register', { error: 'Password must be at least 6 characters long' });
    }
    
    // Check if user exists
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });
    
    if (existingUser) {
      return res.render('register', { error: 'Username or email already exists' });
    }
    
    // Create new user
    const user = new User({ username, email, password });
    await user.save();
    
    // Auto-login after registration
    req.login(user, (err) => {
      if (err) {
        return res.render('register', { error: 'Registration successful but auto-login failed' });
      }
      return res.redirect('/books');
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.render('register', { error: 'Registration failed. Please try again.' });
  }
});

// Login page
router.get('/login', (req, res) => {
  // If user is already logged in, redirect to books
  if (req.isAuthenticated()) {
    return res.redirect('/books');
  }
  res.render('login', { error: null });
});

// Handle login
router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.render('login', { error: 'Invalid username or password' });
    }
    req.login(user, (err) => {
      if (err) {
        return next(err);
      }
      return res.redirect('/books');
    });
  })(req, res, next);
});

// Logout
router.get('/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.redirect('/');
    }
    res.redirect('/');
  });
});

module.exports = router;