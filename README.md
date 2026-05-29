# SkillForge AI

Production-grade AI Career Copilot SaaS built with React 19, TypeScript, Vite, Redux Toolkit, Express, Prisma, MySQL, Cloudinary, and AI provider fallbacks.

## Features

- JWT auth with access and refresh tokens, role-based route guards, and persistent frontend auth
- Resume PDF upload, Cloudinary-ready storage, text extraction, ATS scoring, keyword gaps, and AI rewrite suggestions
- AI cover letters, LinkedIn summaries, interview questions, skill gap detection, roadmaps, and career chat
- Job application tracker with filters, pagination-ready APIs, optimistic frontend mutations, and analytics
- Dark mode, responsive SaaS UI, loading skeletons, empty states, toasts, error boundaries, charts, and Framer Motion animations
- Prisma schema with soft-delete fields, relations, enums, optional admin seeding, and MySQL support
- Docker and Docker Compose for app, database, and Redis-ready architecture

## Architecture

```text
backend/
  prisma/                 Database schema and optional admin seed
  src/
    ai/                   OpenAI, Gemini fallback, prompt builders
    config/               Env, Prisma, Cloudinary, logger
    controllers/          HTTP handlers
    middleware/           Auth, validation, upload, errors, security
    routes/               Versioned REST routes
    services/             Domain logic
    validators/           Zod schemas
    utils/                Token, async, PDF, pagination helpers

frontend/
  src/
    api/                  RTK Query clients
    app/                  Redux store
    components/           Reusable UI primitives
    features/             Slices and feature widgets
    layouts/              Public and app shells
    pages/                Public, protected, and admin pages
    routes/               Router and guards
    services/             Axios base client
    styles/               Tailwind entry
    types/                Shared frontend types
```

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm run dev
```

Optional admin seed:

```bash
SEED_ADMIN_NAME="Admin"
SEED_ADMIN_EMAIL="admin@example.com"
SEED_ADMIN_PASSWORD="replace-with-a-strong-password"
npm run seed
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Default frontend URL: `http://localhost:5173`

Default backend URL: `http://localhost:4000/api/v1`

## Environment

Backend variables are documented in [backend/.env.example](backend/.env.example). Frontend variables are documented in [frontend/.env.example](frontend/.env.example).

The AI layer requires a configured provider. Set `OPENAI_API_KEY` for the primary provider or `GEMINI_API_KEY` for fallback generation. If neither provider is configured, AI endpoints return a clear `AI_PROVIDER_UNAVAILABLE` error.

## API Docs

All routes are versioned under `/api/v1`.

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

### Resume

- `POST /resumes/upload`
- `GET /resumes`
- `GET /resumes/:id`
- `POST /resumes/:id/analyze`

### AI

- `POST /ai/cover-letter`
- `POST /ai/linkedin-summary`
- `POST /ai/interview`
- `POST /ai/skill-gap`
- `POST /ai/roadmap`
- `POST /ai/chat`
- `GET /ai/history`

### Jobs

- `GET /jobs`
- `POST /jobs`
- `PATCH /jobs/:id`
- `DELETE /jobs/:id`

### Users/Admin

- `GET /users/profile`
- `PATCH /users/profile`
- `GET /admin/analytics`

## Docker

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`
- MySQL: `localhost:3306`
- Redis: `localhost:6379`

## Deployment

1. Provision MySQL and Redis.
2. Set backend environment variables including `DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and AI provider keys.
3. Run `npx prisma migrate deploy`.
4. Build backend with `npm run build` and start `npm start`.
5. Build frontend with `npm run build` and serve `frontend/dist` from a static host.
6. Configure `VITE_API_BASE_URL` to point to the deployed backend `/api/v1`.

## Screenshots

- `docs/screenshots/landing.png`
- `docs/screenshots/dashboard.png`
- `docs/screenshots/resume-analyzer.png`
- `docs/screenshots/ai-chat.png`
