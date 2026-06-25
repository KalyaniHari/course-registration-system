const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  major: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  year: { type: Number }
});

module.exports = mongoose.models.Student || mongoose.model('Student', studentSchema);
