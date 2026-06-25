const express = require('express');
const router = express.Router();
const Instructor = require('../models/instructor');

// 🔹 Register Instructor
router.post('/register', async (req, res) => {
  console.log("INSTRUCTOR REGISTER API HIT:", req.body);
  try {
    const { name, email, password, department, title } = req.body;

    const existing = await Instructor.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Instructor already exists' });
    }

    const newInstructor = new Instructor({ name, email, password, department, title });
    const saved = await newInstructor.save();

    res.status(201).json({ message: 'Instructor registered successfully', instructor: saved });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// 🔹 Login Instructor
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const instructor = await Instructor.findOne({ email }).populate('department');
    if (!instructor) {
      return res.status(404).json({ message: 'Instructor not found' });
    }

    if (instructor.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({ message: 'Login successful', instructor });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// 🔹 Get all instructors (with department info)
router.get('/', async (req, res) => {
  try {
    const instructors = await Instructor.find().populate('department', 'name');
    res.json(instructors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 Get instructor by ID
router.get('/:id', async (req, res) => {
  try {
    const instructor = await Instructor.findById(req.params.id).populate('department');
    if (!instructor) return res.status(404).json({ message: 'Instructor not found' });
    res.json(instructor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 Update instructor
router.put('/:id', async (req, res) => {
  try {
    const updated = await Instructor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Instructor not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔹 Delete instructor
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Instructor.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Instructor not found' });
    res.json({ message: 'Instructor deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
