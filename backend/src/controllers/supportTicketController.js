const SupportTicket = require('../models/SupportTicket');
const Notification = require('../models/Notification');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createTicket = asyncHandler(async (req, res) => {
  requireFields(req.body, ['subject', 'message']);
  const userId = req.user?._id || req.body.user;
  
  if (!userId) {
    return res.status(400).json({ message: 'User identification failed' });
  }

  const ticket = await SupportTicket.create({ ...req.body, user: userId });
  
  // Create notification for the user
  try {
    await Notification.create({
      recipient: userId,
      title: 'Ticket Created',
      body: `Your support ticket "${ticket.subject}" has been successfully created.`,
      type: 'system',
      entityType: 'SupportTicket',
      entityId: ticket._id
    });

    // If it's an IT service ticket, notify all IT staff
    if (req.body.category === 'student_it_service') {
      const itStaff = await User.find({ role: 'it' });
      const notifications = itStaff.map(staff => ({
        recipient: staff._id,
        title: 'New IT Ticket',
        body: `New ticket from ${req.user?.name || 'Student'}: ${ticket.subject}`,
        type: 'system',
        entityType: 'SupportTicket',
        entityId: ticket._id
      }));
      
      if (notifications.length > 0) {
        await Notification.insertMany(notifications);
      }
    }
  } catch (error) {
    console.error('Failed to create notification for ticket:', error);
    // Continue execution, don't fail the request
  }

  res.status(201).json(ticket);
});

exports.getTickets = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};

  // If user is student or teacher, they can only see their own tickets
  if (['student', 'teacher'].includes(req.user.role)) {
    filter.user = req.user._id;
  } else if (req.query.user) {
    // Admins/Counselors/IT can filter by user
    filter.user = req.query.user;
  }

  if (req.query.status) filter.status = req.query.status;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.assignedTo) filter.assignedTo = req.query.assignedTo;
  const result = await paginate(
    SupportTicket.find(filter).populate('user', 'name email').populate('assignedTo', 'name email role'),
    { page, limit, skip, sort }
  );
  res.json(result);
});

exports.getTicket = asyncHandler(async (req, res) => {
  const ticket = await SupportTicket.findById(req.params.id)
    .populate('user', 'name email role')
    .populate('assignedTo', 'name email role');
  if (!ticket) return res.status(404).json({ message: 'Support ticket not found' });
  res.json(ticket);
});

exports.addMessage = asyncHandler(async (req, res) => {
  requireFields(req.body, ['body']);
  const ticket = await SupportTicket.findByIdAndUpdate(
    req.params.id,
    {
      $push: {
        messages: { sender: req.user?._id, body: req.body.body, attachments: req.body.attachments || [] },
      },
      status: req.body.status || 'in_progress',
    },
    { new: true }
  );
  if (!ticket) return res.status(404).json({ message: 'Support ticket not found' });
  res.json(ticket);
});

exports.updateTicket = asyncHandler(async (req, res) => {
  const allowed = ['status', 'priority', 'category', 'assignedTo', 'subject'];
  const data = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) data[key] = req.body[key];
  });
  const ticket = await SupportTicket.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!ticket) return res.status(404).json({ message: 'Support ticket not found' });
  res.json(ticket);
});

exports.deleteTicket = asyncHandler(async (req, res) => {
  const ticket = await SupportTicket.findByIdAndDelete(req.params.id);
  if (!ticket) return res.status(404).json({ message: 'Support ticket not found' });
  res.json({ message: 'Support ticket deleted' });
});