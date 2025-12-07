const Grade = require('../models/Grade');
const Submission = require('../models/Submission');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createGrade = asyncHandler(async (req, res) => {
  requireFields(req.body, ['submission', 'assignment', 'student', 'score']);
  const payload = {
    submission: req.body.submission,
    assignment: req.body.assignment,
    student: req.body.student,
    grader: req.user?._id || req.body.grader,
    score: req.body.score,
    maxPoints: req.body.maxPoints,
    letter: req.body.letter,
    rubricScores: req.body.rubricScores,
    feedback: req.body.feedback,
  };
  const grade = await Grade.findOneAndUpdate({ submission: payload.submission }, payload, {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true,
  });
  await Submission.findByIdAndUpdate(payload.submission, {
    score: payload.score,
    feedback: payload.feedback,
    gradedAt: new Date(),
    gradedBy: payload.grader,
    status: 'graded',
  });
  res.status(201).json(grade);
});

exports.getGrades = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};
  if (req.query.assignment) filter.assignment = req.query.assignment;
  if (req.query.student) filter.student = req.query.student;
  const result = await paginate(
    Grade.find(filter)
      .populate('student', 'name email')
      .populate('grader', 'name email')
      .populate('assignment', 'title maxPoints'),
    { page, limit, skip, sort }
  );
  res.json(result);
});

exports.getGrade = asyncHandler(async (req, res) => {
  const grade = await Grade.findById(req.params.id)
    .populate('student', 'name email')
    .populate('grader', 'name email')
    .populate('assignment', 'title maxPoints');
  if (!grade) return res.status(404).json({ message: 'Grade not found' });
  res.json(grade);
});

exports.deleteGrade = asyncHandler(async (req, res) => {
  const grade = await Grade.findByIdAndDelete(req.params.id);
  if (!grade) return res.status(404).json({ message: 'Grade not found' });
  res.json({ message: 'Grade deleted' });
});
