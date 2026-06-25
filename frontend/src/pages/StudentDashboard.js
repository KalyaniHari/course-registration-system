import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function StudentDashboard() {
  const [studentId, setStudentId] = useState('');
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedId = localStorage.getItem('studentId');
    if (!storedId) {
      navigate('/student/login');
      return;
    }

    setStudentId(storedId);

    axios.get('http://localhost:5000/api/courses')
      .then(res => setCourses(res.data))
      .catch(err => console.error('Error fetching courses:', err));

    axios.get('http://localhost:5000/api/enrollments')
      .then(res => {
        const filtered = res.data.filter(enr =>
          enr.student === storedId || enr.student?._id === storedId
        );
        setEnrollments(filtered);
      })
      .catch(err => console.error('Error fetching enrollments:', err));
  }, [navigate]);

  const registerCourse = async (courseId) => {
    try {
      await axios.post('http://localhost:5000/api/enrollments', {
        studentId,
        courseId
      });
      setMessage('Course registration request sent for approval.');
    } catch (err) {
      console.error('Registration error:', err);
      setMessage('Registration failed.');
    }
  };

  const dropEnrollment = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/enrollments/${id}`);
      setEnrollments(prev => prev.filter(e => e._id !== id));
      setMessage('Enrollment dropped successfully.');
    } catch (err) {
      console.error('Drop error:', err);
      setMessage('Failed to drop enrollment.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('studentId');
    navigate('/student/login');
  };

  const isAlreadyRegistered = (courseId) => {
    return enrollments.some(enr => enr.course?._id === courseId);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Student Dashboard</h2>
      <button onClick={handleLogout} style={{ float: 'right', backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px' }}>
        Logout
      </button>
      {message && <p>{message}</p>}

      <h3>Available Courses</h3>
      <ul>
        {courses.map(course => (
          <li key={course._id}>
            {course.name} — Instructor: {course.instructor?.name || course.instructor}
            {isAlreadyRegistered(course._id) ? (
              <button disabled style={{ marginLeft: '10px' }}>Already Registered</button>
            ) : (
              <button onClick={() => registerCourse(course._id)} style={{ marginLeft: '10px' }}>
                Register
              </button>
            )}
          </li>
        ))}
      </ul>

      <h3>My Enrollments</h3>
      <ul>
        {enrollments.map(enr => (
          <li key={enr._id}>
            {enr.course?.name || 'Unknown Course'} — Status: {enr.status}
            <button onClick={() => dropEnrollment(enr._id)} style={{ marginLeft: '10px' }}>Drop</button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '30px' }}>
        <Link to="/student/enrollments">
          <button style={navBtnStyle}>View My Enrollments</button>
        </Link>
        <Link to="/student/drop">
          <button style={navBtnStyle}>Drop a Course</button>
        </Link>
        <Link to="/student/register">
          <button style={navBtnStyle}>Register New Course</button>
        </Link>
      </div>
    </div>
  );
}

const navBtnStyle = {
  margin: '10px',
  padding: '10px 20px',
  fontSize: '14px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  borderRadius: '5px'
};

export default StudentDashboard;
