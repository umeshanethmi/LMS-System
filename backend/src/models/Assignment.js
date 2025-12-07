const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    title: { type: String, required: true },
    description: { type: String },
    type: { type: String, enum: ['essay', 'quiz', 'project', 'presentation'], default: 'essay' },
    attachments: [{ type: String }],
    rubric: { type: Object },
    maxPoints: { type: Number, default: 100 },
    openDate: { type: Date, default: Date.now },
    dueDate: { type: Date },
    allowResubmission: { type: Boolean, default: true },
    visibility: { type: String, enum: ['draft', 'published'], default: 'draft' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Assignment', AssignmentSchema);