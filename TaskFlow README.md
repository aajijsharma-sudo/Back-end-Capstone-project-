# TaskFlow — Project Management & Team Collaboration Platform

**MERN Stack Capstone Project | Domain 05: Project Management & Team Collaboration Platform**

- **Developer:** Ajij Sharma
- **Roll Number:** 2501660020
- **GitHub Repository:** [Back-end-Capstone-project-](https://github.com/aajijsharma-sudo/Back-end-Capstone-project-)
- **Live Demo:** `<Add Your Deployed Vercel/Netlify Link Here>`
- **Demo Video (2 Mins):** `<Add Your Video Link Here>`

---

## 1. Project Overview

**TaskFlow** is a full-stack web application built with the **MERN Stack (MongoDB, Express.js, React.js, Node.js)** that enables project teams to organize workspaces, manage projects, assign tasks, collaborate through comments, and track progress across an interactive Kanban board.

Instead of relying on scattered messages and spreadsheets, teams can coordinate deadlines, visualize workflow stages (`To Do`, `In Progress`, `Review`, `Done`), and enforce role-based access control across workspaces.

---

## 2. Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js (Vite), Tailwind CSS, React Router, Axios |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Authentication & Security** | JWT (JSON Web Tokens), bcryptjs, dotenv, CORS |
| **Deployment** | Vercel (Frontend), Render (Backend), MongoDB Atlas |

---

## 3. User Roles & Access Control

Permissions are enforced at the backend middleware level:
- **Workspace Owner / Admin:** Creates workspaces, generates invite codes, manages member roles, removes members, and creates/archives projects.
- **Project Manager:** Creates and assigns tasks, sets priority levels and due dates, creates milestones, and reviews completed work.
- **Team Member:** Views assigned tasks, updates task statuses on the Kanban board, adds comments/attachments, and tracks personal deadlines.

---

## 4. Key Features

- **Secure Authentication:** Registration, login, logout, password hashing with `bcrypt`, and protected routes using JWT.
- **Multi-User Workspaces:** Create workspaces and invite team members via unique workspace invite codes.
- **Project CRUD & Progress Tracking:** Create, edit, and archive projects with start/end dates and real-time completion metrics.
- **Interactive Kanban Board & List View:** Filter tasks by assignee, priority (`Low`, `Medium`, `High`), and workflow status (`To Do`, `In Progress`, `Review`, `Done`).
- **Task Collaboration & Activity Feed:** Threaded comments with timestamps and automated project activity logs.
- **Milestones & Notifications:** Milestone deadline tracking and in-app notifications for task assignments and status updates.

---

## 5. Folder Structure

```text
Back-end-Capstone-project-/
├── client/                     # React Frontend
│   ├── src/
│   │   ├── assets/             # Static images and icons
│   │   ├── components/         # Reusable UI components (KanbanCard, Navbar, Modals)
│   │   ├── context/            # AuthContext & WorkspaceContext
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/              # Dashboard, KanbanBoard, ProjectDetails, Login, Register
│   │   └── services/           # Axios API service modules
│   └── package.json
├── server/                     # Node.js + Express Backend
│   ├── config/                 # MongoDB connection setup
│   ├── controllers/            # Route controller logic
│   ├── middleware/             # JWT auth & role-based authorization middleware
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # Express REST API routes
│   ├── utils/                  # Seed scripts & helper utilities
│   ├── server.js               # Entry point
│   └── package.json
├── TaskFlow_MERN_Capstone_Documentation.docx
└── README.md
```

---

## 6. Database Schema Overview

1. **User:** `name`, `email` (unique), `passwordHash`, `avatar`, `createdAt`
2. **Workspace:** `name`, `description`, `inviteCode` (unique), `ownerId` (ref: `User`)
3. **WorkspaceMember:** `workspaceId` (ref: `Workspace`), `userId` (ref: `User`), `role` (`Owner`, `Manager`, `Member`)
4. **Project:** `workspaceId` (ref: `Workspace`), `name`, `description`, `startDate`, `endDate`, `status`
5. **Task:** `projectId` (ref: `Project`), `title`, `description`, `assigneeIds` ([ref: `User`]), `priority`, `status`, `dueDate`
6. **Comment:** `taskId` (ref: `Task`), `userId` (ref: `User`), `body`, `createdAt`
7. **Milestone:** `projectId` (ref: `Project`), `title`, `dueDate`, `isCompleted`
8. **Notification:** `userId` (ref: `User`), `actorId` (ref: `User`), `message`, `entityId`, `isRead`

---

## 7. Core API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login user and return JWT |
| `GET` | `/api/auth/me` | Authenticated | Get logged-in user profile |
| `POST` | `/api/workspaces` | Authenticated | Create a new workspace |
| `POST` | `/api/workspaces/join` | Authenticated | Join workspace using invite code |
| `GET` | `/api/workspaces/:id/projects` | Workspace Member | List all projects in a workspace |
| `POST` | `/api/projects` | Owner / Manager | Create a new project |
| `GET` | `/api/projects/:id` | Project Member | Get project overview, tasks, and milestones |
| `POST` | `/api/projects/:id/tasks` | Owner / Manager | Create and assign a new task |
| `PATCH` | `/api/tasks/:taskId/status` | Project Member | Update task Kanban column status |
| `DELETE` | `/api/tasks/:taskId` | Owner / Manager | Delete a task |
| `POST` | `/api/tasks/:taskId/comments` | Project Member | Add a comment to a task |

---

## 8. Environment Variables

Create a `.env` file inside `server/` and `client/` (do not commit actual secrets to GitHub):

### Backend (`server/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Frontend (`client/.env`)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 9. Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/aajijsharma-sudo/Back-end-Capstone-project-.git
   cd Back-end-Capstone-project-
   ```

2. **Install Backend dependencies & start server:**
   ```bash
   cd server
   npm install
   npm run dev
   ```

3. **Install Frontend dependencies & start client:**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser.

---

## 10. Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Workspace Owner** | `owner@taskflow.demo` | `Demo@1234` |
| **Project Manager** | `manager@taskflow.demo` | `Demo@1234` |
| **Team Member** | `member@taskflow.demo` | `Demo@1234` |