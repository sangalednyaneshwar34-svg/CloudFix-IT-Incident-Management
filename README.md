# CloudFix – IT Incident Management System
A MERN application for personal IT incident reporting and tracking. Users can register, sign in, create, edit, delete, search and filter their own incidents, and view status counts.

## Architecture
React + Axios → Express on Node.js → Mongoose → MongoDB. JWT protects incident endpoints; bcrypt hashes passwords. Incident queries are scoped to the authenticated user.

## Setup
Install Node.js 22 LTS, Git and MongoDB Community (or use Atlas). In backend, copy `.env.example` to `.env`, set a strong random JWT_SECRET and MongoDB URI. Run `npm install` then `npm run dev`. In a second terminal, enter frontend, run `npm install` then `npm run dev`. Open http://localhost:5173. API health: http://localhost:5000/api/health. For production frontend builds run `npm run build`.

## API
POST /api/auth/register, POST /api/auth/login; GET/POST /api/incidents; GET/PUT/DELETE /api/incidents/:id. Incident requests require Authorization: Bearer TOKEN.

## Testing checklist (record actual results)
- Register, duplicate email (409), login, wrong password (401).
- Create, list, edit, delete incident; refresh and sign in again to verify persistence.
- Missing title and invalid priority (400); missing token (401); invalid ID (400).
- Register a second user; verify first user's incident cannot be read, updated or deleted (404).
- Search, status filters, dashboard counts, mobile layout, frontend production build.

## Code0 development experience
Pending actual use. Replace this section with 3–5 truthful entries: task, prompt, suggestion, independent verification, outcome. Suggested tasks: schema validation, API authorization, React form handling, error handling, test design. Initial scaffold was generated with ChatGPT; independently review it and document actual changes.

## Screenshots / demonstration
Add actual screenshots after running the app. Do not include secrets or tokens.

## Known limitations
Personal workspace rather than shared team assignments; no real cloud monitoring, pagination, rate limiting or password recovery. Login token is kept in memory, so refreshing requires signing in again. Local development scaffold; not production hardened. Runtime tests and screenshots are pending.
