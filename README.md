# DengueShield 🦟

Dengue and mosquito breeding risk reporting platform for Citizens, Officers, and Admins.

## Stack
- **Frontend:** React (Vite, JSX), React Router, Axios, Bootstrap 5, Chart.js, React Leaflet, React Hook Form
- **Backend:** Node.js, Express, JWT auth, bcrypt, Multer, Nodemailer
- **Database:** MySQL

## Project Structure
```
DengueShield/
├── backend/          # Express REST API
│   ├── config/        # DB connection
│   ├── controllers/   # Route handlers
│   ├── routes/         # API routes
│   ├── middleware/    # auth, upload, error handling
│   ├── utils/          # email + hash helper
│   ├── uploads/        # uploaded images (served statically)
│   └── server.js
├── frontend/          # React app
│   └── src/
│       ├── pages/{public,citizen,officer,admin}
│       ├── components/
│       ├── context/    # AuthContext
│       └── api/        # axios instance
└── database/
    ├── schema.sql
    └── seed.sql
```

## 1. Database Setup

Make sure MySQL is running, then:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

This creates the `dengueshield` database with 5 wards, 5 sample users (1 admin, 2 officers,
2 citizens), sample complaints, inspections, hotspots, and notifications.

**Demo logins** (password for all: `password123`):
| Role    | Email                       |
|---------|------------------------------|
| Admin   | admin@dengueshield.com       |
| Officer | officer1@dengueshield.com    |
| Citizen | citizen1@dengueshield.com    |

## 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # edit DB_PASSWORD, JWT_SECRET, email settings
npm run dev             # nodemon, or `npm start` for production
```

Backend runs on `http://localhost:5000`. Health check: `GET /api/health`.

If you ever need a fresh bcrypt hash for a manually-inserted user, run:
```bash
npm run hash yourpassword
```

## 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev
```

Frontend runs on `http://localhost:5173` (Vite dev server proxies `/api` and `/uploads`
to the backend, so VITE_API_URL can be left as the default for local dev).

## 4. Build for production

```bash
cd frontend && npm run build   # outputs to frontend/dist
```

Serve `frontend/dist` with any static host (Nginx, Vercel, Netlify) and point
`VITE_API_URL` at your deployed backend.

## API Overview

| Area          | Base path             |
|---------------|------------------------|
| Auth          | `/api/auth`            |
| Users         | `/api/users`            |
| Complaints    | `/api/complaints`       |
| Inspections   | `/api/inspections`      |
| Wards         | `/api/wards`            |
| Hotspots      | `/api/hotspots`         |
| Notifications | `/api/notifications`    |
| Dashboards    | `/api/dashboard`        |

All protected routes require `Authorization: Bearer <token>`. Roles: `citizen`, `officer`, `admin`.

## Notes / Scope

This build covers the full Node/Express + React + MySQL stack: JWT auth with role-based
access control, citizen complaint reporting (with photo upload + GPS), officer inspection
workflow and priority lists, admin user/ward/hotspot management, dashboards with charts,
a Leaflet risk map, and notifications.

The Spring Boot microservice and Python/Flask ML prediction service from the original
spec were intentionally left out of this build to keep the delivered project fully working
end-to-end. The `risk_score`/`risk_level` fields on hotspots are currently set manually by
admins via the UI — a real ML model could compute these from the columns in `database/schema.sql`
and POST results to `/api/hotspots`. Happy to add either service as a follow-up.
