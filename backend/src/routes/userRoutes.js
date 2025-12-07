const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { createUser, getUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');
const router = express.Router();

router.use(auth);
router.post('/', authorize('admin', 'it'), createUser);
router.get('/', authorize('admin', 'it'), getUsers);
router.get('/:id', authorize('admin', 'teacher', 'counselor', 'it'), getUser);
router.put('/:id', authorize('admin', 'it'), updateUser);
router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;