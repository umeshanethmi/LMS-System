const Submission = require('../models/Submission');
const asyncHandler = require('../utils/asyncHandler');
const { requireFields } = require('../utils/validators');
const { buildQueryOptions, paginate } = require('../utils/queryOptions');

exports.createSubmission = asyncHandler(async (req, res) => {
  requireFields(req.body, ['assignment']);
  const payload = {
    ...req.body,
    student: req.body.student || req.user?._id,
    status: 'submitted',
    submittedAt: new Date(),
  };
  const submission = await Submission.create(payload);
  res.status(201).json(submission);
});

exports.getSubmissions = asyncHandler(async (req, res) => {
  const { page, limit, skip, sort } = buildQueryOptions(req.query);
  const filter = {};
  if (req.query.assignment) filter.assignment = req.query.assignment;
  if (req.query.student) filter.student = req.query.student;
  if (req.query.status) filter.status = req.query.status;
  const result = await paginate(
    Submission.find(filter).populate('student', 'name email').populate('assignment', 'title course'),
    { page, limit, skip, sort }
  );
  res.json(result);
});

exports.getSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findById(req.params.id)
    .populate('student', 'name email')
    .populate({ path: 'assignment', select: 'title maxPoints course' });
  if (!submission) return res.status(404).json({ message: 'Submission not found' });
  res.json(submission);
});

exports.updateSubmission = asyncHandler(async (req, res) => {
  const allowed = ['status', 'score', 'feedback', 'gradedAt', 'gradedBy'];
  const data = {};
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) data[key] = req.body[key];
  });
  if (data.score !== undefined) {
    data.gradedAt = new Date();
    data.gradedBy = req.user?._id;
    data.status = req.body.status || 'graded';
  }
  const submission = await Submission.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!submission) return res.status(404).json({ message: 'Submission not found' });
  res.json(submission);
});

exports.deleteSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findByIdAndDelete(req.params.id);
  if (!submission) return res.status(404).json({ message: 'Submission not found' });
  res.json({ message: 'Submission deleted' });
});