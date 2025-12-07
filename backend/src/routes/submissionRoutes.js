const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { createSubmission, getSubmissions, getSubmission, updateSubmission, deleteSubmission } = require('../controllers/submissionController');
const router = express.Router();

router.use(auth);
router.post('/', authorize('student', 'teacher'), createSubmission);
router.get('/', authorize('student', 'teacher', 'admin'), getSubmissions);
router.get('/:id', authorize('student', 'teacher', 'admin'), getSubmission);
router.put('/:id', authorize('teacher', 'admin'), updateSubmission);
router.delete('/:id', authorize('admin'), deleteSubmission);

module.exports = router;