const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields, isEmail } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createUser = asyncHandler(async (req, res) => {
  requireFields(req.body, ['name', 'email', 'password', 'role']);
  if (!isEmail(req.body.email)) return res.status(400).json({ message: 'Invalid email' });
  if (!User.ROLES.includes(req.body.role)) return res.status(400).json({ message: 'Invalid role' });
  const exists = await User.findOne({ email: req.body.email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });
  const user = await User.create(req.body);
  res.status(201).json(user);
});

exports.getUsers = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.q) filter.name = new RegExp(req.query.q, 'i');
  const result = await paginate(User.find(filter).select('-password'), { page, limit, skip, sort });
  res.json(result);
});

exports.getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

exports.updateUser = asyncHandler(async (req, res) => {
  const allowed = ['name', 'title', 'department', 'avatarUrl', 'phone', 'status', 'role', 'preferences'];
  const data = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) data[key] = req.body[key];
  });
  if (data.role && !User.ROLES.includes(data.role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }
  const user = await User.findByIdAndUpdate(req.params.id, data, { new: true }).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted' });
});