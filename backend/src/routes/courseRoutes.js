const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { createCourse, getCourses, getCourse, updateCourse, deleteCourse } = require('../controllers/courseController');
const router = express.Router();

router.use(auth);
router.post('/', authorize('teacher', 'admin'), createCourse);
router.get('/', authorize('student', 'teacher', 'admin', 'counselor'), getCourses);
router.get('/:id', authorize('student', 'teacher', 'admin', 'counselor'), getCourse);
router.put('/:id', authorize('teacher', 'admin'), updateCourse);
router.delete('/:id', authorize('admin'), deleteCourse);

module.exports = router;