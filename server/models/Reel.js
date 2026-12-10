const mongoose = require('mongoose');

const reelSchema = new mongoose.Schema({
  title: String,
  // Schema Correction: Sửa lỗi kiểu String thành Number, default 0
  endorsements: { type: Number, default: 0, min: 0 } 
}, { timestamps: true });

module.exports = mongoose.model('Reel', reelSchema);