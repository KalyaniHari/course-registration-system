import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [message, setMessage] = useState('');
  const instructorId = localStorage.getItem('instructorId');
  const navigate = useNavigate();

  useEffect(() => {
    if (!instructorId) {
      setMessage('Instructor not logged in.');
      navigate('/instructor/login');
      return;
    }
    fetchCoursesAndEnrollments();
  }, []);

  const fetchCoursesAndEnrollments = async () => {
    try {
      const [courseRes, enrollmentRes] = await Promise.all([
        axios.get('http://localhost:5000/api/courses'),
        axios.get('http://localhost:5000/api/enrollments')
      ]);

      const instructorCourses = courseRes.data.filter(course =>
        course.instructor === instructorId || course.instructor?._id === instructorId
      );
      setCourses(instructorCourses);

      const myEnrollments = enrollmentRes.data.filter(e =>
        e.course?.instructor?._id === instructorId
      );
      setEnrollments(myEnrollments);
    } catch (err) {
      console.error('Fetch error:', err);
      setMessage('Failed to load data.');
    }
  };

  const handleDecision = async (id, action) => {
    try {
      await axios.put(`http://localhost:5000/api/enrollments/${id}/${action}`);
      setMessage(`Enrollment ${action}ed successfully.`);
      fetchCoursesAndEnrollments();
    } catch (err) {
      console.error(err);
      setMessage(`Failed to ${action} enrollment.`);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enrollment?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/enrollments/${id}`);
      setMessage('Enrollment deleted.');
      fetchCoursesAndEnrollments();
    } catch (err) {
      console.error(err);
      setMessage('Failed to delete enrollment.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('instructorId');
    navigate('/instructor/login');
  };

  return (
    <div style={{ padding: '30px' }}>
      <h2>Instructor Dashboard</h2>
      <button onClick={handleLogout} style={logoutStyle}>Logout</button>

      {/* Navigation Buttons */}
      <div style={{ marginBottom: '20px' }}>
        <Link to="/instructor/dashboard"><button style={navButton}>Dashboard</button></Link>
        <Link to="/instructor/approvals"><button style={navButton}>View Approvals</button></Link>
      </div>

      {message && <p>{message}</p>}

      <h3>Your Courses</h3>
      <ul>
        {courses.map(course => (
          <li key={course._id}>
            {course.name} (Credits: {course.credits})
          </li>
        ))}
      </ul>

      <h3>Pending Enrollment Requests</h3>
      <ul>
        {enrollments.filter(e => e.status === 'pending').map(e => (
          <li key={e._id}>
            Student: {e.student?.name} — Course: {e.course?.name}
            <button onClick={() => handleDecision(e._id, 'accept')} style={approveStyle}>Accept</button>
            <button onClick={() => handleDecision(e._id, 'reject')} style={rejectStyle}>Reject</button>
          </li>
        ))}
      </ul>

      <h3>Accepted Enrollments</h3>
      <ul>
        {enrollments.filter(e => e.status === 'accepted').map(e => (
          <li key={e._id}>
            Student: {e.student?.name} — Course: {e.course?.name}
            <button onClick={() => handleDelete(e._id)} style={deleteStyle}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const logoutStyle = {
  float: 'right',
  backgroundColor: '#343a40',
  color: 'white',
  padding: '8px 12px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

const navButton = {
  marginRight: '10px',
  backgroundColor: '#007bff',
  color: 'white',
  border: 'none',
  padding: '6px 12px',
  borderRadius: '4px'
};

const approveStyle = {
  marginLeft: '10px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  padding: '5px 10px',
  borderRadius: '5px'
};

const rejectStyle = {
  marginLeft: '10px',
  backgroundColor: '#ffc107',
  color: 'black',
  border: 'none',
  padding: '5px 10px',
  borderRadius: '5px'
};

const deleteStyle = {
  marginLeft: '10px',
  backgroundColor: '#dc3545',
  color: 'white',
  border: 'none',
  padding: '5px 10px',
  borderRadius: '5px'
};

export default InstructorDashboard;
