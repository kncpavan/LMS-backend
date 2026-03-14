# LearnHub Learning Management System (MERN Stack)

A complete, full-stack Learning Management System developed with MongoDB, Express, React, and Node.js. Designed as an industry-standard resume project.

## Features Let Down
- **Role-based Access Control**: Student, Instructor, and Admin roles.
- **Course Exploration**: Public catalog and search by keyword.
- **Video Player**: Integrated view for watching lectures with progress tracking (Mark as completed).
- **Dashboards**: Separate, customized dashboards for Instructors to manage content, Admins to manage the entire platform, and Students to monitor their learning journey.
- **Responsive UI**: Tailored with Tailwind CSS, utilizing modern and dynamic color palettes and design features.

## Tech Stack
- **Frontend**: React.js (Vite), React Router v6, Redux Toolkit, TailwindCSS, Axios, Lucide React Icons.
- **Backend**: Node.js, Express.js, MongoDB + Mongoose, JSON Web Tokens (JWT) for Auth, bcryptjs for password hashing.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB URI (Atlas or local)

### Backend Setup
1. Open the `backend` folder.
2. Run `npm install` to install dependencies.
3. Rename `.env.example` to `.env` and fill in your `MONGO_URI` and `JWT_SECRET`.
4. Run `npm run dev` to start the backend server on port 5000.

### Frontend Setup
1. Open the `frontend` folder.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the Vite server. It will run on port `5173` and proxy API requests to port `5000`.

## Architecture Overview
This application follows a strict modular structure. State is maintained inside the frontend slice `authSlice`. Routing is protected dynamically utilizing role indicators returned by JWT payloads. Components represent isolated concerns (`Navbar`, `CourseCard`), keeping pages clean. The backend adheres strictly to MVC concepts (Models, Middlewares, Controllers, Routes).

## Project Documentation
- **[Deployment Instructions](DEPLOYMENT.md)**
- **[API Reference](API_DOCS.md)**
