# 🛡️ Closure Trust Score

An AI-powered grievance analysis dashboard that evaluates complaint closures using a **Closure Trust Score**. The system helps government departments identify suspicious complaint closures, improve transparency, and prioritize re-inspections.

---

## 📌 Overview

Closure Trust Score is a full-stack web application that analyzes grievance records and assigns a trust score based on complaint resolution behavior.

The platform enables officers to:

- Monitor complaint closures
- Detect suspicious complaint resolutions
- Search and filter complaints
- Visualize analytics using interactive charts
- Support better decision making through data insights

---

## ✨ Features

### Dashboard
- Complaint statistics
- Average Trust Score
- Department ranking
- Flagged complaint count

### Complaint Management
- Search complaints by Complaint ID
- Search complaints by Ward
- Filter by Trust Score
- Sort by:
  - Trust Score
  - Complaint ID
  - Resolution Days
  - Date Closed

### Analytics
- Trust Score Distribution
- Complaints by Ward
- Monthly Complaint Trend
- Complaint Status Distribution

### Complaint Details
- Detailed complaint information
- Trust score badge
- Resolution information
- Re-inspection option

---

## 🛠 Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- shadcn/ui
- Axios
- React Router
- Recharts
- Lucide Icons

### Backend

- FastAPI
- SQLite
- SQLAlchemy

### DevOps

- Docker
- Docker Compose

---

## 📂 Project Structure

```text
closure-trust-score
│
├── backend
│   ├── api
│   ├── data
│   ├── models
│   ├── scoring
│   ├── Dockerfile
│   └── requirements.txt
│
├── src
│   ├── components
│   │   ├── analytics
│   │   ├── dashboard
│   │   ├── leaderboard
│   │   ├── navigation
│   │   ├── shared
│   │   ├── tables
│   │   └── ui
│   │
│   ├── pages
│   ├── services
│   ├── layouts
│   └── App.jsx
│
├── docker-compose.yml
└── README.md
```

---

## 📊 Analytics

The dashboard provides visual analytics using Recharts.

- 📈 Trust Score Distribution
- 📊 Complaints by Ward
- 📅 Monthly Complaint Trend
- 🥧 Complaint Status Distribution

---

## 🔍 REST API

### Get Complaints

```
GET /api/complaints
```

Supports

- Search
- Score Filter
- Sorting

---

### Dashboard Statistics

```
GET /api/dashboard/stats
```

---

### Analytics

```
GET /api/analytics
```

---

## 🚀 Run Locally

### Backend

```bash
cd backend

python -m venv venv

source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run FastAPI

```bash
uvicorn api.app:app --reload
```

---

### Frontend

```bash
npm install
```

Start React

```bash
npm run dev
```

---

## 🐳 Run with Docker

Build containers

```bash
docker compose up --build
```

Stop containers

```bash
docker compose down
```

---

## 📸 Screenshots

Add screenshots here.

Example

```
screenshots/
    dashboard.png
    analytics.png
    complaint-details.png
```

---

## 🎯 Future Improvements

- Authentication
- Role Based Access
- Export Reports
- Email Notifications
- Machine Learning Trust Score Prediction
- PostgreSQL Support
- Cloud Deployment

---

## 👨‍💻 Author

Yogarajan 

Built using React, FastAPI and Docker.