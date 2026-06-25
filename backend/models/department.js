const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    building: { type: String },
    head: { type: String }  // e.g., Head of Department name
});

module.exports = mongoose.models.Department || mongoose.model('Department', departmentSchema);

