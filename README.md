# VulnScope 🔒

**Vulnerability Assessment & Security Risk Analysis Platform**

A full-stack application for managing vulnerabilities, risk assessments, and security remediation tracking across organizational assets.

## Tech Stack

| Layer    | Technology                                      |
| -------- | ----------------------------------------------- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Recharts |
| Backend  | NestJS, TypeORM, SQL.js, Swagger                |
| Auth     | JWT + Passport, bcryptjs                        |

## Features

- **Dashboard** — Overview of vulnerabilities, risk scores, and remediation progress
- **Assets** — Manage and track IT assets across environments
- **Vulnerabilities** — Catalog, classify, and score vulnerabilities (CVSS)
- **Risk Assessments** — Analyze and quantify security risk for assets
- **Remediation Tracker** — Assign, track, and verify remediation actions
- **Reports** — Generate PDF/exportable security reports
- **Analytics** — Visualize trends with interactive charts

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Backend

```bash
cd backend
npm install
npm run start:dev
```

API runs on `http://localhost:3001` — Swagger docs at `/api/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs on `http://localhost:5173`.

### Default Accounts

| Role                   | Email                          | Password      |
| ---------------------- | ------------------------------ | ------------- |
| Admin                  | admin@vulnscope.com            | admin123      |
| Security Analyst       | analyst@vulnscope.com          | analyst123    |
| Vulnerability Analyst  | vulnanalyst@vulnscope.com      | vuln123       |
| IT Administrator       | itadmin@vulnscope.com          | it123         |
| Manager                | manager@vulnscope.com          | manager123    |
