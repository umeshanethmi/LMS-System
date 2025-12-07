const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createNotification = asyncHandler(async (req, res) => {
  requireFields(req.body, ['recipient', 'title', 'body']);
  const notification = await Notification.create(req.body);
  res.status(201).json(notification);
});

exports.getNotifications = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};
  if (req.query.recipient) filter.recipient = req.query.recipient;
  if (req.query.type) filter.type = req.query.type;
  if (req.query.unread === 'true') filter.readAt = null;
  const result = await paginate(Notification.find(filter), { page, limit, skip, sort });
  res.json(result);
});

exports.markNotificationRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findByIdAndUpdate(
    req.params.id,
    { readAt: new Date() },
    { new: true }
  );
  if (!notification) return res.status(404).json({ message: 'Notification not found' });
  res.json(notification);
});

exports.deleteNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.findByIdAndDelete(req.params.id);
  if (!notification) return res.status(404).json({ message: 'Notification not found' });
  res.json({ message: 'Notification deleted' });
});
