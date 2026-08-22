const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
  imageUrl: { type: String }, // For the Image Upload Feature
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
