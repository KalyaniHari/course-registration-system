# Course Registration System

A full-stack web application for managing university course registration.
Students can register for and drop courses, instructors can manage course
enrollments, and admins can manage students, instructors, courses, departments,
and enrollments. Built with a **React** frontend and an **Express + MongoDB**
backend.

## Features

**Student** — register/login, browse and register for courses, drop courses,
view enrollments.

**Instructor** — register/login, view assigned courses, approve or reject
student enrollments.

**Admin** — manage students, instructors, courses, departments, and
enrollments from a dashboard.

## Tech Stack

- **Frontend:** React (Create React App), React Router, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB

## Project Structure

```
.
├── backend/                 # Express + MongoDB API
│   ├── models/              # Mongoose models (student, instructor, course, department, enrollment)
│   ├── routes/              # API routes (students, instructors, courses, departments, enrollments, admin)
│   └── server.js            # App entry point
└── frontend/                # React app
    └── src/pages/           # Student, Instructor, and Admin pages
```

## API Overview

Base URL: `http://localhost:5000`

| Resource | Base path |
|----------|-----------|
| Courses | `/api/courses` |
| Students | `/api/students` |
| Instructors | `/api/instructors` |
| Enrollments | `/api/enrollments` |
| Departments | `/api/departments` |
| Admin | `/api/admin` |

## Getting Started

**Prerequisites:** Node.js and a running MongoDB instance
(the backend connects to `mongodb://localhost:27017/courseRegDB`).

**1. Backend**
```bash
cd backend
npm install
npm run dev      # or: npm start
```
The API runs on <http://localhost:5000>.

**2. Frontend**
```bash
cd frontend
npm install
npm start
```
The app runs on <http://localhost:3000> and talks to the backend at port 5000.

## License

Released under the [MIT License](LICENSE).
