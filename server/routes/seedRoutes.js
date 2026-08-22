const express = require('express');
const router = express.Router();

// Seed route disabled - only real-time user data is supported.
router.post('/', (req, res) => {
  res.status(403).json({ message: 'Seed route is disabled. Only real-time user data is supported.' });
});

module.exports = router;
