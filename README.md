# Beacon

**Full-Stack civic issue reporting platform built with React, Vite, Python Flask, PostgreSQL, SQLAlchemy, Cloudinary, and JWT/Firebase authentication.**

<p>
  <a href="https://beacon-nu-olive.vercel.app"><img src="https://img.shields.io/badge/Live_Demo-Vercel-0f172a?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
</p>

---

## Overview

**Beacon** lets citizens report urban issues such as potholes, broken streetlights, or abandoned vehicles quickly from web or mobile browsers. Originally built as the final capstone project for the 4Geeks Academy Full Stack Developer program and deployed live on Vercel (migrated from Render).

**Live App:** [https://beacon-nu-olive.vercel.app](https://beacon-nu-olive.vercel.app)

---

## Key Features

- **Location-Based Issue Reporting:** Create structured urban incident reports tied to real locations.
- **Anonymous or Authenticated Flows:** Citizens can submit issues rapidly or sign in to manage reports.
- **Media Upload Pipeline:** Photo attachments are uploaded and served via Cloudinary CDN.
- **Dual Authentication:** Combines Flask JWT tokens with Firebase Authentication.
- **RESTful API Backend:** Clean relational data models managed with SQLAlchemy and Flask-Migrate (`migrations/`).
- **Responsive UI:** Built with React, Vite, and Bootstrap for desktop and mobile browsers.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| Frontend | React, Vite, JavaScript, Bootstrap, HTML5, CSS3 |
| Backend | Python, Flask, SQLAlchemy, Flask-Migrate, Gunicorn (`src/wsgi.py`) |
| Database | PostgreSQL (hosted on Neon) |
| Auth & Media | JWT, Firebase Authentication, Cloudinary |
| Deployment | Vercel (Vite SPA + Python Flask Serverless Function via `vercel.json` and `api/index.py`; legacy Render config retained) |

---

## Architecture & Engineering Trade-offs

- **Decoupled React SPA + Flask REST API:** Keeping the Vite/React frontend (`src/front`) cleanly separated from the Flask REST layer (`src/api`) lets both sides evolve independently and makes future hosting migrations straightforward (for example, moving from Render free tier to Vercel serverless functions + static CDN).
- **Stateless Container via External Managed Services:** Storing relational data in Neon PostgreSQL and uploaded images in Cloudinary ensures the application container holds zero persistent disk state, avoiding data loss on redeploys or cold restarts.
- **Dual JWT + Firebase Auth:** Pairing managed Firebase identity with standard JWT API tokens accelerated delivery of secure authentication flows without building custom password-recovery and email-verification infrastructure from scratch.

---

## Project Structure

```text
Beacon/
├── src/
│   ├── api/                # Flask REST routes and SQLAlchemy models
│   ├── front/              # React / Vite frontend components and pages
│   ├── app.py              # Flask app factory and entry point
│   ├── wsgi.py             # WSGI entry point for production server
│   ├── firebase.js         # Firebase client initialization
│   └── seeder.py           # Sample data seeding script
├── migrations/             # Alembic / Flask-Migrate schema versions
├── modelo_de_datos.md      # Relational database design documentation
├── Dockerfile.render       # Container build for Render deployment
├── render.yaml             # Render service configuration
└── requirements.txt        # Python dependencies
```

---

## Local Setup

### 1. Clone and configure environment

```bash
git clone https://github.com/martincaross/Beacon.git
cd Beacon
cp .env.example .env
```

Fill in your PostgreSQL (`DATABASE_URL`), JWT secret, Firebase, and Cloudinary keys inside `.env`.

### 2. Backend (Python / Flask)

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
flask db upgrade
flask run --port 3001
```

### 3. Frontend (React / Vite)

```bash
npm install
npm run dev
```
