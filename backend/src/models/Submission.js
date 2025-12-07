const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema(
  {
    assignment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String },
    attachmentUrls: [{ type: String }],
    link: { type: String },
    status: { type: String, enum: ['draft', 'submitted', 'graded', 'returned'], default: 'submitted' },
    submittedAt: { type: Date, default: Date.now },
    gradedAt: { type: Date },
    gradedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    score: { type: Number },
    feedback: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Submission', SubmissionSchema);