# HRMS Lite – Frontend (React)

## Overview

HRMS Lite Frontend is a web interface for managing employees and tracking attendance.
It connects to a live Django REST backend and provides a clean, simple, and professional admin interface.

Built as part of a Full-Stack Coding Assignment emphasizing usability, reusable components, and production deployment.

---

## Live Application

https://hrms-frontend-seven-orcin.vercel.app/

Backend API:

https://hrms-backend-f5nw.onrender.com/api/

---

## Features

* View employees
* Add new employee
* Delete employee
* Mark attendance
* API integration with live backend
* Loading & empty UI states
* Error handling

---

## Tech Stack

* React.js
* Axios
* React Router
* JavaScript (ES6)
* Vercel (Deployment)

---

## Project Structure

src/
├── api.js
├── App.js
├── pages/
│     ├── Employees.js
│     ├── AddEmployee.js
│     └── Attendance.js
└── components/
└── Navbar.js

---

## Run Locally

### 1. Clone repository

git clone <repo-url>

cd frontend

### 2. Install dependencies

npm install

### 3. Start development server

npm start

Application runs at:

http://localhost:3000

---

## API Configuration

API base URL is configured in:

src/api.js

Example:

baseURL: "https://hrms-backend-f5nw.onrender.com/api/"

---

## Deployment

Frontend deployed using **Vercel**.

* Automatic CI/CD from GitHub
* Connected to live backend API

---

## Assumptions

* Single admin usage
* No authentication required
* Focus on core HR operations

---

## Future Improvements

* Dashboard analytics
* Employee search & filters
* Responsive UI enhancements
* Authentication system
* Role-based access

---

## Author

Aman Kumar
Full-Stack Python Developer
