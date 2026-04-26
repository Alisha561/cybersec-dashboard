# Cybersecurity Incident Response System

A complete, production-ready full-stack web application designed for managing cybersecurity incidents, correlating events, analyzing threats, and prioritizing response actions. 

This project was built for a DBMS capstone project, demonstrating advanced SQL queries, 3NF database normalization, and a modern React frontend dashboard.

## 🚀 Features

- **Dark-Theme Dashboard:** A modern, fully responsive SaaS-style interface.
- **Incident Management:** Track and correlate security events and generated alerts.
- **Risk Prioritization:** Automated risk-level calculation based on severity metrics.
- **Threat Intelligence:** Manage known vulnerabilities and associated threats.
- **Mitigation Actions:** Assign and track response actions to security incidents.
- **Role-Based Access Control:** Secure JWT authentication for SOC analysts and admins.

## 💻 Tech Stack

- **Frontend:** React.js (Vite), Vanilla CSS (CSS Variables for Custom Theming), Recharts (Data Visualization), React Router.
- **Backend:** Node.js, Express.js.
- **Database:** PostgreSQL (Cloud-ready, using `pg` driver for raw SQL demonstration).
- **Authentication:** JSON Web Tokens (JWT) & bcrypt.js.

## 🗄️ Database Design (ER Diagram)

The database is normalized to the Third Normal Form (3NF).
Notably, **Alerts** are modeled as a **Weak Entity** dependent on **Events** (using a composite primary key and `ON DELETE CASCADE`).

```mermaid
erDiagram
    Users ||--o{ Mitigation_Actions : "assigned_to"
    Events ||--o{ Alerts : "triggers (Weak Entity)"
    Threats ||--o{ Mitigation_Actions : "requires"
    
    Users {
        int user_id PK
        string username
        string email
        string password_hash
        string role
        timestamp created_at
    }

    Events {
        int event_id PK
        timestamp timestamp
        string source
        string type
        string severity
        text description
    }

    Alerts {
        int alert_id PK "Composite PK with event_id"
        int event_id PK, FK "ON DELETE CASCADE"
        string alert_type
        string risk_level
        string status
    }

    Vulnerabilities {
        int vuln_id PK
        string cve_id
        text description
        string severity
        string system_affected
    }

    Threats {
        int threat_id PK
        string name
        string type
        string impact_level
        string actor
    }

    Mitigation_Actions {
        int action_id PK
        int threat_id FK "ON DELETE CASCADE"
        text action_description
        string status
        int assigned_to FK
        timestamp created_at
    }
```

## 🛠️ Local Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL (Local or Hosted)

### 1. Database Setup
1. Create a local PostgreSQL database (e.g., `cybersec_db`).
2. Run the SQL scripts found in the `database/` folder:
   - Execute `schema.sql` to build tables and constraints.
   - Execute `queries.sql` to test advanced SQL queries (optional).

### 2. Backend Setup
1. Navigate to the `server/` directory:
   ```bash
   cd server
   npm install
   ```
2. Copy the `.env.example` file to `.env` and update the connection variables:
   ```env
   PORT=5000
   DATABASE_URL=postgresql://username:password@localhost:5432/cybersec_db
   JWT_SECRET=your_super_secret_jwt_key
   ```
3. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the `client/` directory:
   ```bash
   cd client
   npm install
   ```
2. Ensure the API URL is correct in your `.env` (or let it default to localhost:5000):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```

## 🌍 Deployment Steps

### Database (Neon/Supabase)
1. Create a new PostgreSQL database on a cloud provider like [Neon](https://neon.tech/) or [Supabase](https://supabase.com/).
2. Run your `schema.sql` via their SQL editor.
3. Copy the provided connection string.

### Backend (Render)
1. Push your repository to GitHub.
2. Go to [Render](https://render.com/) and create a new "Web Service".
3. Point it to the `server/` directory.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add Environment Variables: `DATABASE_URL` (from Neon/Supabase) and `JWT_SECRET`.

### Frontend (Vercel)
1. Go to [Vercel](https://vercel.com/) and import your GitHub repository.
2. Set the Root Directory to `client/`.
3. Framework Preset: `Vite`.
4. Build Command: `npm run build`.
5. Add Environment Variables: `VITE_API_URL` (pointing to your deployed Render backend URL).
6. A `vercel.json` file is already included to handle React Router rewrites.

## 🖼️ Screens Overview

- **Login Screen:** Secure portal for SOC analysts.
- **Dashboard:** High-level KPIs, total events, active high-risk alerts, and a risk distribution bar chart.
- **Events Management:** Tabular view of all security events logged by system sensors.
- **Alerts Management:** Prioritized view of alerts triggered by events, highlighting critical risks.
