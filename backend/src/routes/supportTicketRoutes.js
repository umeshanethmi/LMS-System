const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { createTicket, getTickets, getTicket, addMessage, updateTicket, deleteTicket } = require('../controllers/supportTicketController');
const router = express.Router();

router.use(auth);
router.post('/', authorize('student', 'teacher', 'admin', 'counselor'), createTicket);
router.get('/', authorize('student', 'teacher', 'admin', 'counselor', 'it'), getTickets);
router.get('/:id', authorize('student', 'teacher', 'admin', 'counselor', 'it'), getTicket);
router.post('/:id/messages', authorize('student', 'teacher', 'admin', 'counselor', 'it'), addMessage);
router.put('/:id', authorize('admin', 'counselor', 'it'), updateTicket);
router.delete('/:id', authorize('admin', 'it'), deleteTicket);

module.exports = router;