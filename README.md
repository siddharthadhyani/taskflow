# TaskFlow

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

Full-stack Kanban task management application built with **React**, **Node.js**, **Express**, **PostgreSQL**, and **JWT authentication**.

A collaborative project management tool where users can create projects, organize tasks on a Kanban board, track progress, and manage team collaboration.

## 🚀 Live Demo

> Deployed on Render (API) + Vercel (Client)

## 📸 Screenshots

> Login & Register • Dashboard stats • Kanban board with drag columns • Project management

## 🛠️ Tech Stack

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Authentication | JWT (JSON Web Tokens) |
| Styling | Tailwind CSS, Lucide React |
| Deployment | Render (API), Vercel (Client) |

## ✨ Features

- 🔐 User registration & login with JWT auth
- 📊 Dashboard with project overview & stats
- 📁 Create, edit, delete projects
- 🎯 Kanban board: To Do → In Progress → Done
- ✏️ Create, update, delete tasks with priorities
- 👥 Assign tasks to team members
- 📅 Due dates & status tracking
- 📱 Fully responsive design
- 🔒 Protected routes & API middleware

## 📦 Project Structure

```
taskflow/
├── client/          # React frontend
├── server/          # Node.js + Express API
├── docker-compose.yml
└── README.md
```

## 🏁 Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL
- npm or yarn

### Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Configure .env with your DB credentials & JWT secret
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

### Run with Docker

```bash
docker-compose up --build
```

## 🧪 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/projects | List projects |
| POST | /api/projects | Create project |
| GET | /api/tasks | List tasks |
| POST | /api/tasks | Create task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## 🚀 Deployment (Render)

TaskFlow is deployed on **Render** with a free PostgreSQL database.

### One-click deploy

1. Push this repo to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com) → **New +** → **Blueprint**
3. Connect your GitHub repo `siddharthadhyani/taskflow`
4. Render will detect `render.yaml` and provision:
   - `taskflow-db` (PostgreSQL)
   - `taskflow-server` (Node.js web service)
   - `taskflow-client` (static site)
5. Click **Apply** — your app is live!

### Manual deploy

**Backend (Render Web Service):**
- Root directory: `server`
- Build command: `npm install && npm run migrate`
- Start command: `npm start`
- Env vars: `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV=production`

**Frontend (Render Static Site):**
- Root directory: `client`
- Build command: `npm install && npm run build`
- Env var: `VITE_API_URL=https://taskflow-server.onrender.com/api`

## 📄 License

MIT