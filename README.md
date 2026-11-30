# Blog App (MERN + Docker + CI/CD)

Mini Project - Web Application Projects With React (CSE 3395)

Features: Register / Login (JWT), blog posts create / read / edit / delete,
search, only the author can edit or delete their own post.

## Tech
- Frontend: React 18 + Vite + React Router
- Backend: Node.js + Express + Mongoose + JWT
- Database: MongoDB
- DevOps: Docker, docker-compose, GitHub Actions (CI + CD to Google Cloud Run)

## Structure
```
blog-devops/
  backend/    (server.js, routes, models, middleware, Dockerfile)
  frontend/   (Vite React app, Dockerfile, nginx.conf)
  docker-compose.yml
  .github/workflows/{backend-ci,frontend-ci,cd}.yml
```

## Run with Docker (recommended)
```
docker compose up --build
```
Frontend: http://localhost:3000   Backend: http://localhost:5000/api/health

## Run without Docker
Backend (MongoDB local chalna chahiye):
```
cd backend
copy .env.example .env      (Mac/Linux: cp .env.example .env)
npm install
npm run dev
```
Frontend:
```
cd frontend
copy .env.example .env
npm install
npm run dev
```
Frontend: http://localhost:5173

## API
| Method | Route | Auth | Kaam |
|---|---|---|---|
| POST | /api/auth/register | - | naya user |
| POST | /api/auth/login | - | login, token milta hai |
| GET | /api/auth/me | yes | current user |
| GET | /api/posts?search= | - | saare posts |
| GET | /api/posts/:id | - | ek post |
| POST | /api/posts | yes | post banao |
| PUT | /api/posts/:id | owner | post edit |
| DELETE | /api/posts/:id | owner | post delete |

## GitHub Secrets (CD ke liye)
DOCKERHUB_USERNAME, DOCKERHUB_TOKEN, GCP_SA_KEY, GCP_PROJECT_ID, MONGO_URI, JWT_SECRET
