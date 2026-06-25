import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function InstructorRegister() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    title: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/instructors/register', form);
      alert('Registered successfully!');
      navigate('/instructor/login');
    } catch (err) {
      console.error('Registration failed:', err);
      alert('Error registering instructor');
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Instructor Registration</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required /><br />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required /><br />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required /><br />
        <input name="department" placeholder="Department" value={form.department} onChange={handleChange} /><br />
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default InstructorRegister;
