const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true },
    description: { type: String },
    term: { type: String },
    category: { type: String },
    deliveryMode: { type: String, enum: ['self-paced', 'cohort', 'blended'], default: 'cohort' },
    creditHours: { type: Number, default: 3 },
    coverImage: { type: String },
    tags: [{ type: String }],
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assistants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    visibility: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft' },
    enrollmentStart: { type: Date },
    enrollmentEnd: { type: Date },
    maxSeats: { type: Number },
    syllabusUrl: { type: String },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', CourseSchema);