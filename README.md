# TaskFlow

Full-stack Kanban task management application built with **React**, **Node.js**, **Express**, **PostgreSQL**, and **JWT authentication**.

A collaborative project management tool where users can create projects, organize tasks on a Kanban board, track progress, and manage team collaboration.

## 🚀 Live Demo

> Deployed on Render + Vercel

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

## 📄 License

MIT