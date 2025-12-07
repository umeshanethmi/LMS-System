const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { createAssignment, getAssignments, getAssignment, updateAssignment, deleteAssignment } = require('../controllers/assignmentController');
const router = express.Router();

router.use(auth);
router.post('/', authorize('teacher', 'admin'), createAssignment);
router.get('/', authorize('student', 'teacher', 'admin'), getAssignments);
router.get('/:id', authorize('student', 'teacher', 'admin'), getAssignment);
router.put('/:id', authorize('teacher', 'admin'), updateAssignment);
router.delete('/:id', authorize('admin'), deleteAssignment);

module.exports = router;