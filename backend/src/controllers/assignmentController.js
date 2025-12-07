const Assignment = require('../models/Assignment');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createAssignment = asyncHandler(async (req, res) => {
  requireFields(req.body, ['course', 'title', 'type']);
  const assignment = await Assignment.create(req.body);
  res.status(201).json(assignment);
});

exports.getAssignments = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};
  if (req.query.course) filter.course = req.query.course;
  if (req.query.lesson) filter.lesson = req.query.lesson;
  if (req.query.status) filter.visibility = req.query.status;
  const result = await paginate(Assignment.find(filter), { page, limit, skip, sort });
  res.json(result);
});

exports.getAssignment = asyncHandler(async (req, res) => {
  const assignment = await Assignment.findById(req.params.id).populate('course', 'title code');
  if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
  res.json(assignment);
});

exports.updateAssignment = asyncHandler(async (req, res) => {
  const allowed = [
    'title',
    'description',
    'type',
    'attachments',
    'rubric',
    'maxPoints',
    'openDate',
    'dueDate',
    'allowResubmission',
    'visibility',
  ];
  const data = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) data[key] = req.body[key];
  });
  const assignment = await Assignment.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
  res.json(assignment);
});

exports.deleteAssignment = asyncHandler(async (req, res) => {
  const assignment = await Assignment.findByIdAndDelete(req.params.id);
  if (!assignment) return res.status(404).json({ message: 'Assignment not found' });
  res.json({ message: 'Assignment deleted' });
});