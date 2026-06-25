const mongoose = require('mongoose');

const instructorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  title: { type: String } // e.g., Assistant Professor
});

module.exports = mongoose.models.Instructor || mongoose.model('Instructor', instructorSchema);
