const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    body: { type: String, required: true },
    type: { type: String, enum: ['system', 'course', 'assignment', 'message'], default: 'system' },
    entityType: { type: String },
    entityId: { type: mongoose.Schema.Types.ObjectId },
    readAt: { type: Date },
    deliveredChannels: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', NotificationSchema);
