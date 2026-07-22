# 📁 KavyaVarsini Projects Workspace

Welcome to the central workspace for KavyaVarsini's projects. This repository hosts a collection of production-ready web applications, including industrial management software and real-time e-commerce analytics dashboards.

---

## 🚀 Workspace Projects

| Project Logo/Name | Primary Stack | Description & Key Features | Directory |
| :--- | :--- | :--- | :--- |
| **🏭 Powerloom Salary & Production System** | Flask, SQLite, Scikit-learn, Chart.js | Production tracking, automated weekly wages, loan advance management, ML-based yield forecasting, and PDF payslips. | [Powerloom_Salary_System_phase2](./Powerloom_Salary_System_phase2) |
| **🛒 ShopSphere Analytics Dashboard** | MongoDB, Express, React, Node (MERN), Socket.IO | Real-time analytics for revenue, monthly sales charts, top customer rankings, and live WebSocket updates. | [shopsphere-dashboard](./shopsphere-dashboard) |

---

## 🏭 1. Powerloom Salary & Production Management System

An end-to-end web application built for **Jai Krishna Weaving Mills** to streamline daily loom production tracking, automated worker weekly salary calculation, loan/advance management, ML-driven yield forecasting, and professional printable payslips.

### 🌟 Key Features
* **Live KPI Dashboard**: Real-time stats for total workers, active looms, today's output, weekly meters weaved, and total salaries.
* **Interactive Visualizations**: Line and bar charts showing production trends, top performers, monthly yield, and individual loom efficiency.
* **Machine Learning Alerts**: Anomaly detection identifies looms operating below expected benchmarks.
* **Financial Control & Operations**: Automatic wage calculation per meter weaved, loan advance deduction tracking, and worker incentive bonuses.
* **Payslips & PDF Exporting**: PDF salary report generator and high-resolution official payslips featuring mill letterhead.
* **Dual Theme Support**: Modern UI with responsive layouts and Dark/Light Mode.

### ⚙️ Quick Start
1. Navigate to the project directory:
   ```bash
   cd Powerloom_Salary_System_phase2
   ```
2. Set up virtual environment and install packages:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate

   pip install -r requirements.txt
   ```
3. Launch the application:
   ```bash
   python app.py
   ```
   Open `http://127.0.0.1:5000` in your web browser.

---

## 🛒 2. ShopSphere Analytics Dashboard

A real-time MERN Stack analytics dashboard for monitoring revenue, monthly sales, and top customers with live WebSocket updates.

### 🌟 Key Features
* **Admin Authentication**: Secure JWT-based login mechanism.
* **Aggregated Metrics**: MongoDB aggregation pipelines computing total revenue, monthly sales distribution, and customer rankings.
* **Real-time Live Updates**: Integrated with Socket.IO so the dashboard auto-updates instantly when new orders are received via UI or API.
* **Cosmetic Premium Theme**: Upgraded to an industry-standard, responsive dark and royal theme.
* **REST & Bulk APIs**: Support for single order creation and bulk import.

### ⚙️ Quick Start
1. Navigate to the project directory:
   ```bash
   cd shopsphere-dashboard
   ```
2. Install dependencies:
   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```
3. Seed the MongoDB Database:
   Ensure you have MongoDB running locally (`mongodb://127.0.0.1:27017`), then run:
   ```bash
   # In the backend directory
   npm run seed
   ```
   *Seeded Admin Credentials:* Email: `admin@shopsphere.com` | Password: `admin123`
4. Start both servers:
   ```bash
   # Start backend (starts on port 3003) - inside backend/
   npm start

   # Start frontend (Vite server) - inside frontend/
   npm run dev
   ```
   Open the printed frontend local URL in your browser (e.g., `http://localhost:5173/`).

---

## 🛠️ Combined Stack Summary

* **Frontend Frameworks & Libraries**: React, Vite, Chart.js, HTML5, Vanilla CSS3, FontAwesome.
* **Backend Frameworks**: Node.js (Express), Python (Flask).
* **Databases**: MongoDB (Mongoose), SQLite.
* **Real-time & ML**: Socket.IO, Scikit-learn, Pandas, NumPy.
