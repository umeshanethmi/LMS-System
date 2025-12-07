const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const {
  createNotification,
  getNotifications,
  markNotificationRead,
  deleteNotification,
} = require('../controllers/notificationController');

const router = express.Router();

router.use(auth);
router.post('/', authorize('admin', 'teacher', 'it'), createNotification);
router.get('/', authorize('student', 'teacher', 'admin', 'counselor', 'it'), getNotifications);
router.patch('/:id/read', authorize('student', 'teacher', 'admin', 'counselor', 'it'), markNotificationRead);
router.delete('/:id', authorize('admin', 'it'), deleteNotification);

module.exports = router;
