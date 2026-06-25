import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminManageEnrollments() {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/enrollments');
      setEnrollments(res.data);
    } catch (err) {
      console.error('Error fetching enrollments:', err);
      alert('Could not fetch enrollments');
    }
  };

  const deleteEnrollment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this enrollment?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/enrollments/${id}`);
      fetchEnrollments();
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Error deleting enrollment');
    }
  };

  return (
    <div style={{ padding: '30px' }}>
      <h2>All Enrollments</h2>
      {enrollments.length === 0 ? (
        <p>No enrollments found.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f2f2f2' }}>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Instructor</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enr) => (
              <tr key={enr._id}>
                <td>{enr.student?.name || 'N/A'}</td>
                <td>{enr.course?.name || 'N/A'}</td>
                <td>{enr.course?.instructor?.name || 'N/A'}</td>
                <td>{enr.course?.department?.name || 'N/A'}</td>
                <td>{enr.status}</td>
                <td>
                  <button onClick={() => deleteEnrollment(enr._id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminManageEnrollments;
