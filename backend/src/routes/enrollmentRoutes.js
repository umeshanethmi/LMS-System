const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const {
  createEnrollment,
  getEnrollments,
  getEnrollment,
  updateEnrollment,
  deleteEnrollment,
} = require('../controllers/enrollmentController');

const router = express.Router();

router.use(auth);
router.post('/', authorize('student', 'teacher', 'admin'), createEnrollment);
router.get('/', authorize('student', 'teacher', 'admin', 'counselor'), getEnrollments);
router.get('/:id', authorize('student', 'teacher', 'admin', 'counselor'), getEnrollment);
router.put('/:id', authorize('teacher', 'admin', 'counselor'), updateEnrollment);
router.delete('/:id', authorize('admin'), deleteEnrollment);

module.exports = router;
