# ⚡ TaskTracker — MERN Stack Task Manager

A full-stack task management app built with MongoDB, Express.js, React, and Node.js.

## Features

### Mandatory
- ✅ Full **CRUD** — Create, Read, Update, Delete tasks
- ✅ **Form validation** — client-side + server-side
- ✅ **REST API** — 6 endpoints with proper status codes
- ✅ **MongoDB** integration via Mongoose with indexed queries
- ✅ **Responsive UI** — works on mobile, tablet, desktop
- ✅ **Dynamic updates** — no page refresh (React state + fetch)

### Bonus
- 🔍 **Search** — live search across title and description
- 🔽 **Filtering** — by status and priority
- ↕️ **Sorting** — by date, priority, due date, or title
- 📊 **Stats bar** — live count of tasks + completion progress
- 🏷️ **Tags** — categorize tasks with custom tags
- 📅 **Due dates** — overdue and upcoming alerts
- 🔔 **Toast notifications** — success/error feedback
- ⚡ **Quick status toggle** — Start/Complete/Reopen without opening modal
- 🌙 **Dark UI** — polished glassmorphism dark theme
- 🔑 **Environment variables** — `.env` for all secrets

---

## Project Structure

```
tasktracker/
├── backend/
│   ├── models/Task.js        # Mongoose schema
│   ├── routes/tasks.js       # 6 REST endpoints
│   ├── server.js             # Express app
│   ├── .env.example
│   └── render.yaml           # Render deploy config
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TaskCard.jsx   # Individual task card
    │   │   ├── TaskForm.jsx   # Create/edit modal
    │   │   ├── FilterBar.jsx  # Search + filter controls
    │   │   └── StatsBar.jsx   # Stats + progress bar
    │   ├── hooks/
    │   │   └── useTasks.js    # Data fetching custom hook
    │   ├── utils/
    │   │   └── api.js         # API client utility
    │   ├── App.jsx
    │   └── index.css          # CSS variables + global styles
    ├── .env.example
    └── vercel.json            # Vercel deploy config
```

---

## REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List all tasks (supports `?status`, `?priority`, `?sort`, `?search`) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Full update |
| PATCH | `/api/tasks/:id/status` | Quick status update |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/health` | Health check |

---

## Local Setup

### 1. Clone and install
```bash
git clone <your-repo>
cd tasktracker
npm run install:all
```

### 2. Configure backend
```bash
cd backend
cp .env.example .env
# Edit .env — add your MongoDB Atlas URI
```

### 3. Configure frontend
```bash
cd frontend
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api (default for local)
```

### 4. Run
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Visit `http://localhost:5173`

---

## Deployment

### Backend → Render (Free)
1. Push `backend/` folder to GitHub
2. New Web Service on [render.com](https://render.com)
3. Set env vars: `MONGO_URI`, `CLIENT_URL` (your Vercel URL)
4. Deploy → copy your Render URL

### Frontend → Vercel (Free)
1. Push `frontend/` folder to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Set env var: `VITE_API_URL=https://your-render-url/api`
4. Deploy

### MongoDB → MongoDB Atlas (Free)
1. Create cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create DB user, whitelist `0.0.0.0/0` for Render
3. Copy connection string to `MONGO_URI`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, CSS Modules |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Deployment | Vercel (FE) + Render (BE) + MongoDB Atlas |

---

## Task Schema

```js
{
  title: String,        // required, 2-100 chars
  description: String,  // optional, max 500 chars
  status: enum,         // 'todo' | 'in-progress' | 'done'
  priority: enum,       // 'low' | 'medium' | 'high'
  dueDate: Date,        // optional
  tags: [String],       // optional array
  createdAt: Date,      // auto
  updatedAt: Date       // auto
}
```
