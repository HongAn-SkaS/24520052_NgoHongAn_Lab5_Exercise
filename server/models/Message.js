const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  roomId: { type: String, required: true, index: true },
  senderUid: { type: String, required: true },
  senderName: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  text: { type: String, required: true },
}, { timestamps: true }); // Tự động thêm createdAt, updatedAt

module.exports = mongoose.model('Message', messageSchema);