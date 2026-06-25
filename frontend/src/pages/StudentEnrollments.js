import React, { useEffect, useState } from 'react';
import axios from 'axios';

function StudentEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const studentId = localStorage.getItem('studentId');

  useEffect(() => {
    if (!studentId) {
      alert('No student ID found. Please login first.');
      return;
    }

    axios.get('http://localhost:5000/api/enrollments')
      .then(response => {
        const filtered = response.data.filter(enr => enr.student?._id === studentId);
        setEnrollments(filtered);
      })
      .catch(error => {
        console.error('Error fetching enrollments:', error);
        alert('Failed to fetch enrollments');
      });
  }, [studentId]);

  return (
    <div style={{ padding: '30px' }}>
      <h2>My Enrollments</h2>
      {enrollments.length === 0 ? (
        <p>No enrollments found.</p>
      ) : (
        <ul>
          {enrollments.map(enrollment => (
            <li key={enrollment._id}>
              <strong>Course:</strong> {enrollment.course?.name || 'N/A'} |{' '}
              <strong>Instructor:</strong> {enrollment.course?.instructor?.name || 'N/A'} |{' '}
              <strong>Status:</strong> {enrollment.status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentEnrollments;
