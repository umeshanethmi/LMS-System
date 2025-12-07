const Enrollment = require('../models/Enrollment');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createEnrollment = asyncHandler(async (req, res) => {
  requireFields(req.body, ['course']);
  const payload = {
    course: req.body.course,
    student: req.body.student || req.user?._id,
    status: req.body.status || 'pending',
  };
  const enrollment = await Enrollment.findOneAndUpdate(
    { course: payload.course, student: payload.student },
    payload,
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  res.status(201).json(enrollment);
});

exports.getEnrollments = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};
  if (req.query.course) filter.course = req.query.course;
  if (req.query.student) filter.student = req.query.student;
  if (req.query.status) filter.status = req.query.status;
  const result = await paginate(
    Enrollment.find(filter).populate('student', 'name email').populate('course', 'title code'),
    { page, limit, skip, sort }
  );
  res.json(result);
});

exports.getEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id)
    .populate('student', 'name email')
    .populate('course', 'title code');
  if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
  res.json(enrollment);
});

exports.updateEnrollment = asyncHandler(async (req, res) => {
  const allowed = ['status', 'progress', 'lastAccessedAt'];
  const data = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) data[key] = req.body[key];
  });
  const enrollment = await Enrollment.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
  res.json(enrollment);
});

exports.deleteEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
  if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
  res.json({ message: 'Enrollment deleted' });
});
