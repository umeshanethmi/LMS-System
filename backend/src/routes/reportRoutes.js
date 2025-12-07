const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { getDashboardStats, getCoursePerformance } = require('../controllers/reportController');

const router = express.Router();

router.use(auth);
router.get('/dashboard', authorize('teacher', 'admin', 'counselor'), getDashboardStats);
router.get('/courses/:courseId', authorize('teacher', 'admin', 'counselor'), getCoursePerformance);

module.exports = router;
