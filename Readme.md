AssetFlow

Enterprise Asset & Resource Management System — a centralized platform for organizations to track, allocate, book, and maintain physical assets and shared resources, replacing spreadsheets and paper logs.

Built for [Hackathon Name] · MERN Stack (MongoDB, Express, React, Node.js)


Overview

AssetFlow gives any organization — schools, hospitals, factories, offices — a single system to manage the full lifecycle of physical assets and shared resources: registration, allocation, transfers, bookings, maintenance, audits, and reporting.

Features


🔐 Role-based access — Admin, Asset Manager, Department Head, Employee, each with scoped permissions
🏢 Organization Setup — departments, asset categories, employee directory
📦 Asset Registration & Directory — asset tagging, lifecycle status, search & filter
🔄 Allocation & Transfer — no double-allocation, structured transfer/approval workflow
📅 Resource Booking — time-slot booking with automatic overlap prevention
🛠 Maintenance Management — request → approval → resolution workflow
📋 Audit Cycles — scheduled audits with discrepancy tracking
📊 Reports & Analytics — utilization trends and exportable reports
🔔 Activity Logs & Notifications — full audit trail of key actions


Tech Stack

LayerTechnologyFrontendReact (Vite), React Router, AxiosBackendNode.js, ExpressDatabaseMongoDB, MongooseAuthJWT, bcrypt

Project Structure

AssetFlow/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth, error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── utils/           # Helpers (JWT, etc.)
│   └── server.js
├── frontend/
│   └── src/
│       ├── context/     # AuthContext
│       ├── pages/       # Login, Signup, Dashboard, etc.
│       ├── routes/      # ProtectedRoute
│       ├── services/    # Axios API client
│       └── App.jsx
└── README.md

Getting Started

Prerequisites


Node.js v18+
MongoDB (local instance or free MongoDB Atlas cluster)


1. Clone the repo

bashgit clone https://github.com/YOUR_USERNAME/assetflow.git
cd assetflow

2. Backend setup

bashcd backend
cp .env.example .env    # add your MONGO_URI and JWT_SECRET
npm install
npm run dev              # runs on http://localhost:5000

3. Frontend setup

bashcd ../frontend
npm install
npm run dev               # runs on http://localhost:5173

4. Try it

Go to http://localhost:5173/signup, create an account, and log in.