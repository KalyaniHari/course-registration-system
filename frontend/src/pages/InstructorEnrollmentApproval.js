import React, { useEffect, useState } from 'react';
import axios from 'axios';

const InstructorEnrollmentApproval = () => {
  const [pendingEnrollments, setPendingEnrollments] = useState([]);

  const fetchPendingEnrollments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/enrollments/pending');
      setPendingEnrollments(response.data);
    } catch (err) {
      console.error("Error fetching pending enrollments:", err);
    }
  };

  useEffect(() => {
    fetchPendingEnrollments();
  }, []);

  const handleApproval = async (id, action) => {
    try {
      await axios.put(`http://localhost:5000/api/enrollments/${id}/${action}`);
      fetchPendingEnrollments(); // Refresh list after action
    } catch (err) {
      console.error(`Error ${action} enrollment:`, err);
    }
  };

  return (
    <div>
      <h2>Pending Enrollments</h2>
      {pendingEnrollments.length === 0 ? (
        <p>No pending enrollments</p>
      ) : (
        <ul>
          {pendingEnrollments.map((enrollment) => (
            <li key={enrollment._id}>
              Student: {enrollment.student.name} | Course: {enrollment.course.name}
              <button onClick={() => handleApproval(enrollment._id, 'accept')} style={{ margin: '0 10px' }}>Accept</button>
              <button onClick={() => handleApproval(enrollment._id, 'reject')}>Reject</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default InstructorEnrollmentApproval;
