import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminManageInstructors() {
  const [instructors, setInstructors] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', department: '', title: '' });

  useEffect(() => {
    fetchInstructors();
  }, []);

  const fetchInstructors = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/instructors');
      setInstructors(res.data);
    } catch (err) {
      console.error('Error fetching instructors:', err);
      alert('Error fetching instructors');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/instructors', form);
      fetchInstructors();
      setForm({ name: '', email: '', department: '', title: '' });
    } catch (err) {
      console.error('Error adding instructor:', err);
      alert('Error adding instructor');
    }
  };

  const deleteInstructor = async (id) => {
    if (!window.confirm('Are you sure you want to delete this instructor?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/instructors/${id}`);
      fetchInstructors();
    } catch (err) {
      console.error('Error deleting instructor:', err);
      alert('Error deleting instructor');
    }
  };

  return (
    <div style={{ padding: '30px' }}>
      <h3>Manage Instructors</h3>
      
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
          placeholder="Department"
          value={form.department}
          onChange={e => setForm({ ...form, department: e.target.value })}
        />
        <input
          placeholder="Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <button type="submit">Add Instructor</button>
      </form>

      <ul>
        {instructors.map(instr => (
          <li key={instr._id}>
            {instr.name} ({instr.email}) — {instr.department} | {instr.title}
            <button
              onClick={() => deleteInstructor(instr._id)}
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

export default AdminManageInstructors;
