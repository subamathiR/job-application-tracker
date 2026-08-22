const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getRecentApplications,
  getInterviews
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/stats', getDashboardStats);
router.get('/recent', getRecentApplications);
router.get('/interviews', getInterviews);

module.exports = router;
