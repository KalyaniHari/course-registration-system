import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminManageStudents() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', major: '', year: '' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/students');
      setStudents(res.data);
    } catch (err) {
      console.error('Error fetching students:', err);
      alert('Error fetching students');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/students', form);
      fetchStudents();
      setForm({ name: '', email: '', major: '', year: '' });
    } catch (err) {
      console.error('Error adding student:', err);
      alert('Error adding student');
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.error('Error deleting student:', err);
      alert('Error deleting student');
    }
  };

  return (
    <div style={{ padding: '30px' }}>
      <h3>Manage Students</h3>

      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          placeholder="Major"
          value={form.major}
          onChange={e => setForm({ ...form, major: e.target.value })}
        />
        <input
          placeholder="Year"
          type="number"
          value={form.year}
          onChange={e => setForm({ ...form, year: e.target.value })}
        />
        <button type="submit">Add Student</button>
      </form>

      <ul>
        {students.map(student => (
          <li key={student._id}>
            {student.name} ({student.email}) — {student.major}, Year {student.year}
            <button
              onClick={() => deleteStudent(student._id)}
              style={{
                marginLeft: '10px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '5px'
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminManageStudents;
