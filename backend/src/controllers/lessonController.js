const Lesson = require('../models/Lesson');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createLesson = asyncHandler(async (req, res) => {
  requireFields(req.body, ['course', 'title', 'format']);
  const lesson = await Lesson.create(req.body);
  res.status(201).json(lesson);
});

exports.getLessons = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};
  if (req.query.course) filter.course = req.query.course;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.format) filter.format = req.query.format;
  const result = await paginate(Lesson.find(filter), { page, limit, skip, sort: req.query.sort || 'order' });
  res.json(result);
});

exports.getLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id).populate('course', 'title code teacher');
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  res.json(lesson);
});

exports.updateLesson = asyncHandler(async (req, res) => {
  const allowed = [
    'title',
    'summary',
    'content',
    'format',
    'mediaUrl',
    'resourceUrls',
    'scormPackageId',
    'order',
    'releaseDate',
    'durationMinutes',
    'status',
  ];
  const data = {};
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) data[field] = req.body[field];
  });
  const lesson = await Lesson.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  res.json(lesson);
});

exports.deleteLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findByIdAndDelete(req.params.id);
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  res.json({ message: 'Lesson deleted' });
});