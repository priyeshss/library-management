const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);

const { protect, adminOnly } = require('../middleware/authMiddleware');

// ✅ Protected Route (any logged-in user)
router.get('/profile', protect, (req, res) => {
  res.json({
    message: 'Profile accessed',
    user: req.user
  });
});

// ✅ Admin Route
router.get('/admin', protect, adminOnly, (req, res) => {
  res.json({
    message: 'Welcome Admin'
  });
});
module.exports = router;