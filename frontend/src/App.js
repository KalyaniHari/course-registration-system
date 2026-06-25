import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './pages/Navbar'; // ✅ Ensure Navbar.js is in the pages/ directory

// Admin Pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminManageStudents from './pages/AdminManageStudents';
import AdminManageInstructors from './pages/AdminManageInstructors';
import AdminManageDepartments from './pages/AdminManageDepartments';
import AdminManageCourses from './pages/AdminManageCourses';
import AdminManageEnrollments from './pages/AdminManageEnrollments';

// Instructor Pages
import InstructorLogin from './pages/InstructorLogin';
import InstructorRegister from './pages/InstructorRegister';
import InstructorDashboard from './pages/InstructorDashboard';
import InstructorEnrollmentApproval from './pages/InstructorEnrollmentApproval';

// Student Pages
import StudentLogin from './pages/StudentLogin';
import StudentRegister from './pages/StudentRegister';
import StudentDashboard from './pages/StudentDashboard';
import StudentCourseRegistration from './pages/StudentCourseRegistration';
import StudentEnrollments from './pages/StudentEnrollments';
import StudentCourseDrop from './pages/StudentCourseDrop';

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>University Course Registration System</h1>
      <p>Please use the navigation bar to log in or register.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<AdminManageStudents />} />
        <Route path="/admin/instructors" element={<AdminManageInstructors />} />
        <Route path="/admin/departments" element={<AdminManageDepartments />} />
        <Route path="/admin/courses" element={<AdminManageCourses />} />
        <Route path="/admin/enrollments" element={<AdminManageEnrollments />} />

        {/* Instructor Routes */}
        <Route path="/instructor/login" element={<InstructorLogin />} />
        <Route path="/instructor/register" element={<InstructorRegister />} />
        <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
        <Route path="/instructor/approvals" element={<InstructorEnrollmentApproval />} />

        {/* Student Routes */}
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/register" element={<StudentRegister />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/register-course" element={<StudentCourseRegistration />} />
        <Route path="/student/enrollments" element={<StudentEnrollments />} />
        <Route path="/student/drop" element={<StudentCourseDrop />} />
      </Routes>
    </Router>
  );
}

export default App;
