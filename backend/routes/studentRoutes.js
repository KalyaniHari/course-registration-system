const express = require('express');
const router = express.Router();
const Student = require('../models/student');

// 🔹 REGISTER - /api/students/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, major, year } = req.body;

    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already exists' });
    }

    const newStudent = new Student({ name, email, password, major, year });
    const saved = await newStudent.save();

    res.status(201).json({ message: 'Student registered successfully', student: saved });
  } catch (err) {
    console.error('Student Registration Error:', err);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// 🔹 LOGIN - /api/students/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email }).populate('major', 'name');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    if (student.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({
      message: 'Login successful',
      student: {
        _id: student._id,
        name: student.name,
        email: student.email,
        major: student.major // department details populated
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// 🔹 CREATE (Fallback - Admin use only)
router.post('/', async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    const saved = await newStudent.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔹 READ all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().populate('major', 'name');
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 READ student by ID
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('major', 'name');
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 UPDATE student
router.put('/:id', async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Student not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔹 DELETE student
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
