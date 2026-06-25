import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StudentCourseRegistration = () => {
  const studentId = localStorage.getItem('studentId');
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/courses');
      setCourses(res.data);
    } catch (err) {
      console.error('Error fetching courses:', err);
    }
  };

  const fetchEnrollments = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/enrollments');
      const registeredCourses = res.data
        .filter(enr => enr.student?._id === studentId)
        .map(enr => enr.course._id);
      setEnrollments(registeredCourses);
    } catch (err) {
      console.error('Error fetching enrollments:', err);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchEnrollments();
  }, []);

  const registerCourse = async (courseId) => {
    try {
      await axios.post('http://localhost:5000/api/enrollments', {
        studentId,
        courseId
      });
      alert('Registration request submitted!');
      fetchEnrollments();
    } catch (err) {
      console.error('Registration failed:', err);
      alert('Error during registration.');
    }
  };

  const getInstructorName = (course) => {
    return course.instructor?.name || 'Unknown';
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Available Courses</h2>
      {courses.length === 0 ? (
        <p>No courses available.</p>
      ) : (
        <ul>
          {courses.map(course => (
            <li key={course._id} style={{ marginBottom: '10px' }}>
              <strong>{course.name}</strong> — {getInstructorName(course)} ({course.credits} credits)
              <br />
              {enrollments.includes(course._id) ? (
                <button disabled>Already Registered</button>
              ) : (
                <button onClick={() => registerCourse(course._id)}>Register</button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentCourseRegistration;
