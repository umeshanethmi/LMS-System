const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const ROLES = ['student', 'teacher', 'admin', 'counselor', 'it'];

const NotificationPrefSchema = new mongoose.Schema(
  {
    email: { type: Boolean, default: true },
    sms: { type: Boolean, default: false },
    push: { type: Boolean, default: true },
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, required: true, default: 'student' },
    title: { type: String },
    department: { type: String },
    avatarUrl: { type: String },
    phone: { type: String },
    status: { type: String, enum: ['active', 'inactive', 'invited'], default: 'active' },
    preferences: { type: NotificationPrefSchema, default: () => ({}) },
    lastLoginAt: { type: Date },
    onboardingComplete: { type: Boolean, default: false },
  },
  { timestamps: true }
);

UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

UserSchema.statics.ROLES = ROLES;

module.exports = mongoose.model('User', UserSchema);