const Course = require('../models/Course');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Enrollment = require('../models/Enrollment');
const asyncHandler = require('../utils/asyncHandler');

exports.getDashboardStats = asyncHandler(async (req, res) => {
  const [courses, assignments, submissions, enrollments] = await Promise.all([
    Course.countDocuments({ visibility: 'published' }),
    Assignment.countDocuments({ visibility: 'published' }),
    Submission.countDocuments({ status: 'submitted' }),
    Enrollment.countDocuments({ status: 'approved' }),
  ]);
  res.json({ courses, assignments, submissions, enrollments });
});

exports.getCoursePerformance = asyncHandler(async (req, res) => {
  const courseId = req.params.courseId;
  const assignmentIds = await Assignment.find({ course: courseId }).distinct('_id');
  const [enrollmentCount, submissionCount] = await Promise.all([
    Enrollment.countDocuments({ course: courseId, status: 'approved' }),
    Submission.countDocuments({ assignment: { $in: assignmentIds } }),
  ]);
  res.json({ courseId, enrollmentCount, submissionCount, assignments: assignmentIds.length });
});
