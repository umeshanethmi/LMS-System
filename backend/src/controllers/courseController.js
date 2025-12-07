const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createCourse = asyncHandler(async (req, res) => {
  requireFields(req.body, ['title', 'code', 'teacher']);
  const payload = { ...req.body, visibility: req.body.visibility || 'draft' };
  const course = await Course.create(payload);
  res.status(201).json(course);
});

exports.getCourses = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};
  if (req.query.teacher) filter.teacher = req.query.teacher;
  if (req.query.term) filter.term = req.query.term;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.visibility) filter.visibility = req.query.visibility;
  if (req.query.q) filter.title = new RegExp(req.query.q, 'i');
  const result = await paginate(
    Course.find(filter)
      .populate('teacher', 'name email role')
      .populate('assistants', 'name email role'),
    { page, limit, skip, sort }
  );
  res.json(result);
});

exports.getCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id)
    .populate('teacher', 'name email role')
    .populate('assistants', 'name email role');
  if (!course) return res.status(404).json({ message: 'Course not found' });
  const enrollmentStats = await Enrollment.countDocuments({ course: course._id, status: 'approved' });
  res.json({ course, stats: { enrollments: enrollmentStats } });
});

exports.updateCourse = asyncHandler(async (req, res) => {
  const allowed = [
    'title',
    'code',
    'description',
    'term',
    'category',
    'deliveryMode',
    'creditHours',
    'coverImage',
    'tags',
    'teacher',
    'assistants',
    'visibility',
    'enrollmentStart',
    'enrollmentEnd',
    'maxSeats',
    'syllabusUrl',
  ];
  const data = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) data[key] = req.body[key];
  });
  const course = await Course.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
});

exports.deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  await Enrollment.deleteMany({ course: course._id });
  res.json({ message: 'Course deleted' });
});