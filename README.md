# 💼 Job Application Tracker – Full Stack Web Application

A **modern, professional, responsive Job Application Tracker** built for students and job seekers to manage career applications, monitor pipeline progress, get upcoming interview reminders, and analyze application statistics with interactive visualizations.

---

## 🚀 Features

- **🔐 User Authentication**: Secure JWT-based authentication with bcrypt password hashing, persistent login, and protected routes.
- **📊 Interactive Dashboard**:
  - 6 Real-time Summary Cards (Total, Applied, Tests, Interviews, Selected, Rejected).
  - Calculated Performance Metrics (Interview Rate %, Selection Rate %, Rejection Rate %, Monthly Submissions).
  - 3 Recharts Visualizations:
    1. Status Distribution (Pie / Donut Chart)
    2. Applications Over Time (Line Chart)
    3. Job Type Breakdown (Bar Chart)
  - Today's & Upcoming Interviews Countdown Reminders.
  - Recent Applications List.
- **💼 Application Management (CRUD)**:
  - Add, View, Edit, and Delete job applications.
  - Custom status badges (`Applied`, `Test`, `Interview`, `Selected`, `Rejected`).
  - Progress Pipeline Visual Timeline (`Applied → Test → Interview → Selected` or `Applied → Test → Rejected`).
- **🔍 Dynamic Live Search & Multi-Filters**:
  - Live search by Company, Job Role, or Location.
  - Multi-filtering by Status, Job Type, and Application Date (Today, This Week, This Month, Custom Date Range).
- **📅 Interview Reminders**:
  - Dedicated page with countdown badges (e.g. "6 days left" or "Today!").
- **🌱 One-Click Demo Sample Data**:
  - Pre-load realistic sample job applications (Google, Microsoft, Amazon, Zoho, TCS, Infosys, Wipro) for instant demonstration.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React.js (v18+) with Vite
- **Routing**: React Router DOM (v6)
- **HTTP Client**: Axios
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (Custom Design System with Dark Navy SaaS Palette, Glassmorphism, and Micro-interactions)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL (via `mysql2` and `sequelize` ORM)
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs

---

## 📁 Project Structure

```text
job-application-tracker/
│
├── client/                      # React Frontend (Vite)
│   ├── src/
│   │   ├── components/          # Reusable UI Components (Sidebar, Header, StatusBadge, Timeline, Modals)
│   │   ├── context/             # AuthContext & Toast Notifications
│   │   ├── layouts/             # DashboardLayout Wrapper
│   │   ├── pages/               # Login, Register, Dashboard, Applications, Details, Interviews, Statistics, Settings
│   │   ├── services/            # Axios API Configuration & Endpoints
│   │   ├── App.jsx              # React Router Configuration
│   │   ├── main.jsx             # React Entry Point
│   │   └── index.css            # Global CSS Design System
│   ├── vite.config.js           # Vite Server & API Proxy Config
│   └── package.json
│
├── server/                      # Express Backend REST API
│   ├── config/                  # MySQL Database Connection & Sequelize Config (db.js)
│   ├── controllers/             # Auth, Application, & Dashboard Controllers
│   ├── middleware/              # JWT Auth & Error Handling Middleware
│   ├── models/                  # User & Application Sequelize Models
│   ├── routes/                  # Express Router Definitions (Auth, Applications, Dashboard, Seed)
│   ├── server.js                # Server Entry Point
│   ├── .env                     # Backend Environment Variables
│   └── package.json
│
├── .env.example
├── package.json                 # Root script runner
└── README.md
```

---

## 💻 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- MySQL Server (Running locally on `127.0.0.1:3306` via XAMPP, MySQL Workbench, or local service)

---

### Step 1: Clone or Navigate to Project Directory
```bash
cd "d:\job application tracker"
```

### Step 2: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## ⚙️ Environment Configuration

1. Create a `.env` file in the `server` directory (`server/.env`):

```env
PORT=5000
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_database_password
DB_NAME=job_tracker_db
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key_here
```

> ⚠️ **Security Warning**: Do not share or publish actual secrets, passwords, or API keys in public repositories or README files. Use environment variables stored in your local `.env` file.

---

## 🚀 Running the Application

### Single Command (Recommended)

From the project root directory (`d:\job application tracker`), run:

```bash
npm run dev
```

This single command will use `concurrently` to start **both** the Express backend server (on `http://localhost:5000`) and the Vite React frontend client (on `http://localhost:5173`) simultaneously in one terminal window!

---

### Option B: Run Server & Client Independently

**Start Backend Server:**
```bash
npm run server
```

**Start Frontend Client:**
```bash
npm run client
```

---

## 📡 REST API Endpoints

### 🔐 Authentication (`/api/auth`)
- `POST /api/auth/register` – Register a new user (`name`, `email`, `password`, `confirmPassword`)
- `POST /api/auth/login` – Login user (`email`, `password`)
- `GET  /api/auth/me` – Get current logged-in user profile *(Protected)*

### 💼 Job Applications (`/api/applications`)
- `GET    /api/applications` – Get user applications with optional `search`, `status`, `jobType`, `dateFilter` params *(Protected)*
- `GET    /api/applications/:id` – Get application details by ID *(Protected)*
- `POST   /api/applications` – Create a new application *(Protected)*
- `PUT    /api/applications/:id` – Update an existing application *(Protected)*
- `DELETE /api/applications/:id` – Delete an application *(Protected)*

### 📊 Dashboard & Analytics (`/api/dashboard`)
- `GET /api/dashboard/stats` – Get application counts, performance rates, and chart data *(Protected)*
- `GET /api/dashboard/recent` – Get latest applications *(Protected)*
- `GET /api/dashboard/interviews` – Get today's & upcoming interviews *(Protected)*

### 🌱 Demo Seed Data (`/api/seed`)
- `POST /api/seed` – Load sample applications (Google, Microsoft, Amazon, Zoho, TCS, Infosys, Wipro) *(Protected)*

---

## 🧪 Testing the Complete Application Flow

1. Open `http://localhost:5173` in your browser.
2. **Register** a new account or **Login**.
3. On the **Dashboard**, click **"Load Sample Data"** to instantly populate realistic sample job applications.
4. Observe real-time stats (Total, Interview Rate, Selection Rate, Rejection Rate) and 3 Recharts graphs update instantly.
5. Go to **Applications**, test live search (`Google`, `Software Engineer`, `Seattle`), and apply multi-filters (Status, Job Type, Date).
6. Click **Details** on an application to view the progress timeline (`Applied → Test → Interview → Selected`).
7. Click **Edit** to update status to `Interview` and set an interview date to test countdown reminders on the **Dashboard** and **Interviews** pages.
8. Click **Delete** to test the modal confirmation dialog.

---

## 📜 License
This project is open-source and available for educational, college placement, and portfolio demonstration purposes.
