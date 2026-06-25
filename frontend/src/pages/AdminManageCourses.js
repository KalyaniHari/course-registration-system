import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminManageCourses() {
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    name: '',
    instructor: '',
    department: '',
    credits: ''
  });

  useEffect(() => {
    fetchCourses();
    fetchInstructors();
    fetchDepartments();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/courses');
      setCourses(res.data);
    } catch (err) {
      alert('Error fetching courses');
    }
  };

  const fetchInstructors = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/instructors');
      setInstructors(res.data);
    } catch (err) {
      console.error('Error fetching instructors:', err);
    }
  };

  const fetchDepartments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error('Error fetching departments:', err);
    }
  };

  const handleInstructorChange = (e) => {
    const selectedInstructorId = e.target.value;
    const selectedInstructor = instructors.find(ins => ins._id === selectedInstructorId);

    setForm({
      ...form,
      instructor: selectedInstructorId,
      department: selectedInstructor?.department || ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/courses', {
        name: form.name,
        instructor: form.instructor,
        department: form.department,
        credits: parseInt(form.credits)
      });
      setForm({ name: '', instructor: '', department: '', credits: '' });
      fetchCourses();
    } catch (err) {
      console.error('Error adding course:', err);
      alert('Error adding course');
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm('Delete this course?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`);
      fetchCourses();
    } catch (err) {
      alert('Error deleting course');
    }
  };

  const getInstructorName = (id) => {
    const instructor = instructors.find(ins => ins._id === id);
    return instructor ? instructor.name : 'Unknown';
  };

  const getDepartmentName = (id) => {
    const dept = departments.find(dep => dep._id === id);
    return dept ? dept.name : 'Unknown';
  };

  return (
    <div style={{ padding: '30px' }}>
      <h3>Manage Courses</h3>

      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <input
          placeholder="Course Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Credits"
          type="number"
          value={form.credits}
          onChange={e => setForm({ ...form, credits: e.target.value })}
          required
        />

        <select
          value={form.instructor}
          onChange={handleInstructorChange}
          required
        >
          <option value="">Select Instructor</option>
          {instructors.map(ins => (
            <option key={ins._id} value={ins._id}>
              {ins.name}
            </option>
          ))}
        </select>

        <input
          value={getDepartmentName(form.department)}
          readOnly
          disabled
          placeholder="Department"
          style={{ backgroundColor: '#eee' }}
        />

        <button type="submit">Add Course</button>
      </form>

      <ul>
        {courses.map(course => (
          <li key={course._id}>
            {course.name} — Instructor: {getInstructorName(course.instructor)}, Department: {getDepartmentName(course.department)}, Credits: {course.credits}
            <button onClick={() => deleteCourse(course._id)} style={{ marginLeft: '10px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminManageCourses;
