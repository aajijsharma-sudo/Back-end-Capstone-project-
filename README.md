# TaskFlow — Project Management & Team Collaboration Platform

**MERN Stack Capstone Project | Domain 05: Project Management & Team Collaboration**

- **Developer:** Ajij Sharma
- **Roll Number:** 2501660020
- **GitHub Repository:** [Back-end-Capstone-project-](https://github.com/aajijsharma-sudo/Back-end-Capstone-project-)

---

## 1. Project Overview
**TaskFlow** is a full-stack web application built with the **MERN Stack (MongoDB, Express.js, React.js, Node.js)** that enables project teams to organize workspaces, manage projects, assign tasks, collaborate via comments, and track progress across an interactive Kanban board.

---

## 2. Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose ODM
- **Authentication & Security:** JWT (JSON Web Tokens), bcryptjs, dotenv, CORS

---

## 3. Repository Structure
```text
TaskFlow-MERN-Capstone/
├── client/                  # React.js + Vite Frontend
│   ├── src/
│   │   ├── components/      # Navbar, KanbanBoard, TaskModal
│   │   ├── context/         # AuthContext
│   │   ├── pages/           # Login, Register, Dashboard, ProjectBoard
│   │   ├── services/        # Axios API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── server/                  # Node.js + Express.js Backend
│   ├── config/              # MongoDB connection
│   ├── controllers/         # Auth, Workspace, Project, Task, Milestone controllers
│   ├── middleware/          # JWT auth & RBAC middleware
│   ├── models/              # Mongoose schemas (User, Workspace, Project, Task, Comment, Milestone)
│   ├── routes/              # REST API routes
│   ├── utils/               # Database seed script
│   ├── server.js
│   └── package.json
└── README.md
```

---

## 4. Local Setup & Installation

### 1. Backend Setup
```bash
cd server
npm install
cp .env.example .env
npm run seed   # Optional: populates demo data
npm run dev
```

### 2. Frontend Setup
```bash
cd client
npm install
cp .env.example .env
npm run dev
```

---

## 5. Demo Credentials (After running `npm run seed`)
| Role | Email | Password |
| :--- | :--- | :--- |
| **Project Manager** | `manager@taskflow.demo` | `Demo@1234` |
| **Team Member** | `member@taskflow.demo` | `Demo@1234` |
