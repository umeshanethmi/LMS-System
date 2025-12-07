const mongoose = require('mongoose');

const LessonSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    title: { type: String, required: true },
    summary: { type: String },
    content: { type: String },
    format: { type: String, enum: ['video', 'text', 'pdf', 'scorm'], default: 'text' },
    mediaUrl: { type: String },
    resourceUrls: [{ type: String }],
    scormPackageId: { type: String },
    order: { type: Number, default: 0 },
    releaseDate: { type: Date },
    durationMinutes: { type: Number },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lesson', LessonSchema);