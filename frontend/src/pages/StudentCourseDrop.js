import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StudentCourseDrop = () => {
  const studentId = localStorage.getItem('studentId');
  const [enrollments, setEnrollments] = useState([]);

  const fetchEnrollments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/enrollments');
      const studentEnrollments = response.data.filter(enr => enr.student?._id === studentId && enr.status === 'accepted');
      setEnrollments(studentEnrollments);
    } catch (error) {
      console.error('Error fetching enrollments:', error);
    }
  };

  const dropEnrollment = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/enrollments/${id}`);
      alert('Enrollment dropped successfully!');
      fetchEnrollments();
    } catch (error) {
      console.error('Error dropping enrollment:', error);
      alert('Error dropping enrollment');
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Enrollments</h2>
      {enrollments.length === 0 ? (
        <p>No accepted enrollments found.</p>
      ) : (
        <ul>
          {enrollments.map((enr) => (
            <li key={enr._id}>
              {enr.course?.name} ({enr.course?.credits} credits) — Instructor: {enr.course?.instructor?.name || 'N/A'}
              <button onClick={() => dropEnrollment(enr._id)} style={{ marginLeft: '10px' }}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentCourseDrop;
