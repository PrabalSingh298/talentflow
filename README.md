# TalentFlow

TalentFlow is a hiring platform project with a React frontend and a new Express + MongoDB backend scaffold.

## Frontend

- Stack: React, Redux Toolkit, Vite
- Run:

```bash
npm run dev
```

## Backend (Phase 1)

### What is implemented

- Express app bootstrap with security and logging middlewares
- MongoDB connection setup with Mongoose
- Core schemas:
  - User
  - Job
  - Candidate
  - Application
  - Note
- API base versioning: `/api/v1`
- Initial routes:
  - `GET /api/v1/health`
  - `GET /api/v1/jobs`
  - `POST /api/v1/jobs`
  - `GET /api/v1/candidates`
  - `POST /api/v1/candidates`

### Setup

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Create `backend/.env` from `backend/.env.example` and add your MongoDB Atlas URI.

3. Run backend:

```bash
npm run dev:server
```

## Notes

- Backend and frontend are currently separate runtimes.
- Jobs and candidates flows are integrated to backend `/api/v1` routes through Vite proxy.
- Notes flow is integrated to backend `/api/v1/notes`.
- Assessment flows are integrated to backend `/api/v1/assessments`.
