const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { createLesson, getLessons, getLesson, updateLesson, deleteLesson } = require('../controllers/lessonController');
const router = express.Router();

router.use(auth);
router.post('/', authorize('teacher', 'admin'), createLesson);
router.get('/', authorize('student', 'teacher', 'admin', 'counselor'), getLessons);
router.get('/:id', authorize('student', 'teacher', 'admin', 'counselor'), getLesson);
router.put('/:id', authorize('teacher', 'admin'), updateLesson);
router.delete('/:id', authorize('admin'), deleteLesson);

module.exports = router;