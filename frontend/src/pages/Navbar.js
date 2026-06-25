import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const navStyle = {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    padding: '15px',
    backgroundColor: '#f0f0f0',
    borderBottom: '1px solid #ccc'
  };

  const linkStyle = {
    textDecoration: 'none',
    color: 'black',
    fontWeight: 'bold',
    backgroundColor: '#d0e6ff',
    padding: '8px 14px',
    borderRadius: '6px'
  };

  return (
    <div style={navStyle}>
      <Link to="/" style={linkStyle}>Home</Link>
      
      <Link to="/admin/login" style={linkStyle}>Admin Login</Link>
      <Link to="/student/login" style={linkStyle}>Student Login</Link>
      <Link to="/instructor/login" style={linkStyle}>Instructor Login</Link>

      <Link to="/student/register" style={linkStyle}>Student Register</Link>
      <Link to="/instructor/register" style={linkStyle}>Instructor Register</Link>
    </div>
  );
};

export default Navbar;
