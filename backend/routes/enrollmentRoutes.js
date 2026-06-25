const express = require('express');
const router = express.Router();
const Enrollment = require('../models/enrollment');
const Student = require('../models/student');
const Course = require('../models/course');

// 🔹 Create new enrollment
router.post('/', async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    const student = await Student.findById(studentId);
    const course = await Course.findById(courseId);

    if (!student || !course) {
      return res.status(404).json({ message: 'Student or course not found' });
    }

    // ❌ Prevent duplicate pending/accepted enrollment
    const existing = await Enrollment.findOne({ student: studentId, course: courseId, status: { $in: ['pending', 'accepted'] } });
    if (existing) {
      return res.status(400).json({ message: 'You already requested or enrolled in this course' });
    }

    const newEnrollment = new Enrollment({ student: studentId, course: courseId, status: 'pending' });
    const saved = await newEnrollment.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔹 Get all enrollments (for Admin & Instructor)
router.get('/', async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('student')
      .populate({
        path: 'course',
        populate: [
          { path: 'instructor' },
          { path: 'department' }
        ]
      });

    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 Get enrollment by ID
router.get('/:id', async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id)
      .populate('student')
      .populate({
        path: 'course',
        populate: [
          { path: 'instructor' },
          { path: 'department' }
        ]
      });

    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
    res.json(enrollment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 Update enrollment (admin)
router.put('/:id', async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    const student = await Student.findById(studentId);
    const course = await Course.findById(courseId);
    if (!student || !course) {
      return res.status(404).json({ message: 'Student or course not found' });
    }

    const updated = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { student: studentId, course: courseId },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Enrollment not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔹 Delete enrollment
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Enrollment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Enrollment not found' });
    res.json({ message: 'Enrollment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 Accept enrollment (instructor)
router.put('/:id/accept', async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { status: 'accepted' },
      { new: true }
    );
    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
    res.json({ message: 'Enrollment accepted', enrollment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔹 Reject enrollment (instructor)
router.put('/:id/reject', async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { status: 'rejected' },
      { new: true }
    );
    if (!enrollment) return res.status(404).json({ message: 'Enrollment not found' });
    res.json({ message: 'Enrollment rejected', enrollment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
