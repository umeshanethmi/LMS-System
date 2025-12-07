const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { createGrade, getGrades, getGrade, deleteGrade } = require('../controllers/gradeController');

const router = express.Router();

router.use(auth);
router.post('/', authorize('teacher', 'admin'), createGrade);
router.get('/', authorize('student', 'teacher', 'admin'), getGrades);
router.get('/:id', authorize('student', 'teacher', 'admin'), getGrade);
router.delete('/:id', authorize('admin'), deleteGrade);

module.exports = router;
