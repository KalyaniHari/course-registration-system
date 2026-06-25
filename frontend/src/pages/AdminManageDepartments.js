import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminManageDepartments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ name: '', building: '', head: '' });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/departments');
      setDepartments(res.data);
    } catch (err) {
      console.error('Error fetching departments:', err);
      alert('Error fetching departments');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/departments', form);
      fetchDepartments();
      setForm({ name: '', building: '', head: '' });
    } catch (err) {
      console.error('Error adding department:', err);
      alert('Error adding department');
    }
  };

  const deleteDepartment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this department?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/departments/${id}`);
      fetchDepartments();
    } catch (err) {
      console.error('Error deleting department:', err);
      alert('Error deleting department');
    }
  };

  return (
    <div style={{ padding: '30px' }}>
      <h3>Manage Departments</h3>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <input
          placeholder="Department Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Building"
          value={form.building}
          onChange={e => setForm({ ...form, building: e.target.value })}
        />
        <input
          placeholder="Head of Department"
          value={form.head}
          onChange={e => setForm({ ...form, head: e.target.value })}
        />
        <button type="submit">Add Department</button>
      </form>

      <ul>
        {departments.map(dep => (
          <li key={dep._id}>
            {dep.name} ({dep.building}) — Head: {dep.head}
            <button onClick={() => deleteDepartment(dep._id)} style={{ marginLeft: '10px' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminManageDepartments;
