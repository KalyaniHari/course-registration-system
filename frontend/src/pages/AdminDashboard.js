import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AdminDashboard() {
  const [data, setData] = useState({
    students: [],
    instructors: [],
    courses: [],
    departments: [],
    enrollments: []
  });
  const [message, setMessage] = useState('');

  const fetchAll = async () => {
    try {
      const [students, instructors, courses, departments, enrollments] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/students'),
        axios.get('http://localhost:5000/api/admin/instructors'),
        axios.get('http://localhost:5000/api/admin/courses'),
        axios.get('http://localhost:5000/api/admin/departments'),
        axios.get('http://localhost:5000/api/admin/enrollments'),
      ]);
      setData({
        students: students.data,
        instructors: instructors.data,
        courses: courses.data,
        departments: departments.data,
        enrollments: enrollments.data
      });
    } catch (err) {
      console.error('Error fetching admin data:', err);
      setMessage('Error fetching admin data.');
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const deleteItem = async (type, id) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`)) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/${type}/${id}`);
      setMessage(`${type} deleted successfully.`);
      fetchAll();
    } catch (err) {
      console.error('Delete error:', err);
      setMessage(`Failed to delete ${type}`);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Admin Dashboard</h2>
      {message && <p>{message}</p>}

      {/* Top Manage Buttons */}
      <div style={buttonContainerStyle}>
        <Link to="/admin/students"><button style={manageButtonStyle}>Manage Students</button></Link>
        <Link to="/admin/instructors"><button style={manageButtonStyle}>Manage Instructors</button></Link>
        <Link to="/admin/departments"><button style={manageButtonStyle}>Manage Departments</button></Link>
        <Link to="/admin/courses"><button style={manageButtonStyle}>Manage Courses</button></Link>
        <Link to="/admin/enrollments"><button style={manageButtonStyle}>Manage Enrollments</button></Link>
      </div>

      {/* View Detailed Enrollments Button */}
      <div style={{ margin: '20px 0' }}>
        <Link to="/admin/enrollments">
          <button style={buttonStyle}>View Detailed Enrollments</button>
        </Link>
      </div>

      {/* Sections for Data */}
      <section style={sectionStyle}>
        <h3>Students</h3>
        <ul>
          {data.students.map(s => (
            <li key={s._id}>
              {s.name} - {s.email}
              <button onClick={() => deleteItem('students', s._id)} style={deleteStyle}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section style={sectionStyle}>
        <h3>Instructors</h3>
        <ul>
          {data.instructors.map(i => (
            <li key={i._id}>
              {i.name} - {i.email}
              <button onClick={() => deleteItem('instructors', i._id)} style={deleteStyle}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section style={sectionStyle}>
        <h3>Courses</h3>
        <ul>
          {data.courses.map(c => (
            <li key={c._id}>
              {c.name} - Instructor: {c.instructor?.name || 'N/A'}, Dept: {c.department?.name || 'N/A'}
              <button onClick={() => deleteItem('courses', c._id)} style={deleteStyle}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section style={sectionStyle}>
        <h3>Departments</h3>
        <ul>
          {data.departments.map(d => (
            <li key={d._id}>
              {d.name} - {d.building}
              <button onClick={() => deleteItem('departments', d._id)} style={deleteStyle}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <section style={sectionStyle}>
        <h3>Enrollments</h3>
        <ul>
          {data.enrollments.map(e => (
            <li key={e._id}>
              {e.student?.name} → {e.course?.name}
              <button onClick={() => deleteItem('enrollments', e._id)} style={deleteStyle}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const sectionStyle = {
  marginTop: '30px',
  padding: '10px',
  border: '1px solid #ddd',
  borderRadius: '6px'
};

const deleteStyle = {
  marginLeft: '15px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  padding: '5px 10px'
};

const buttonStyle = {
  marginBottom: '20px',
  padding: '10px 20px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

const manageButtonStyle = {
  padding: '10px 20px',
  margin: '10px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

const buttonContainerStyle = {
  marginBottom: '30px',
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '20px'
};

export default AdminDashboard;
