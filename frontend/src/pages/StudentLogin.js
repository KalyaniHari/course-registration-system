import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function StudentLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/students/login', {
        email,
        password
      });
      setMessage(`Welcome back, ${response.data.name}!`);
      localStorage.setItem('studentId', response.data._id);
      navigate('/student/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      setMessage(err.response?.data?.message || 'Login failed.');
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Student Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        /><br /><br />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        /><br /><br />
        <button type="submit" style={buttonStyle}>Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

const inputStyle = {
  padding: '10px',
  width: '220px',
  fontSize: '16px'
};

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '16px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '5px'
};

export default StudentLogin;
