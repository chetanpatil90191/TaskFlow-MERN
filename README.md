# TaskFlow — MERN Task Management Dashboard

A full-stack task manager built with MongoDB, Express, React, and Node.js. Create, view, update, filter, and delete tasks; track task status, priority, and due dates.

## Features
- Create, edit, and delete tasks
- Status: Todo, In Progress, Completed
- Priority: Low, Medium, High
- Optional due date and description
- Search by title/description; filter by status and priority
- Dashboard counts and overdue indicator
- Responsive React interface
- Express REST API, Mongoose model, validation and centralized error handling
- Backend tests for health and task validation/API behavior

## Architecture
```text
React (Vite) ── Axios / REST JSON ──> Express + Node.js ── Mongoose ──> MongoDB
  client/src/                         server/src/
  components/                        routes/
  pages/                             controllers/
                                     models/
                                     middleware/
```

## Requirements
- Node.js 18+ (recommended 20+)
- MongoDB local instance or MongoDB Atlas connection string
- npm

## Setup

### 1. Configure MongoDB
Install/run MongoDB locally, or create an Atlas database and copy its connection string.

### 2. Backend
```bash
cd server
cp .env.example .env
```
Edit `server/.env` and set `MONGODB_URI` to your database connection string.
```bash
npm install
npm run dev
```
API starts at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 3. Frontend (new terminal)
```bash
cd client
npm install
npm run dev
```
Open the Vite URL printed in terminal (usually `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Server health |
| GET | `/api/tasks` | List tasks; supports `?status=Todo&priority=High&search=exam` |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

Example POST body:
```json
{
  "title": "Prepare project demo",
  "description": "Check API and rehearse the walkthrough",
  "status": "In Progress",
  "priority": "High",
  "dueDate": "2026-12-28"
}
```

## Testing
```bash
cd server
npm install
npm test
```
Tests use mocked model calls for validation/API behavior and do not require a live MongoDB instance. For end-to-end verification, run both services and create/edit/delete a task in the UI; check persistence after refresh.

## Code0 AI development record
**Important:** Fill this section with your actual Code0 sessions during development. Do not claim these activities happened until you perform them and independently verify the result.

Suggested 3–5 activities to document:
1. **Understand architecture:** Ask Code0 to explain the React-to-Express-to-Mongoose request flow. Verify by tracing `client/src/api/tasks.js`, `server/src/routes/taskRoutes.js`, and `server/src/controllers/taskController.js`.
2. **Build a component:** Ask Code0 to help implement the task form with controlled inputs and validation. Verify required title, select options, date handling, and edit-mode values manually.
3. **API/database integration:** Ask Code0 to review CRUD routes and Mongoose schema. Verify endpoints with the UI or a REST client and inspect MongoDB records.
4. **Debugging:** Ask Code0 to diagnose an error you actually encounter (for example, API unavailable or invalid date). Record the real error, suggested fix, and your test confirming the fix.
5. **Testing/refactoring:** Ask Code0 to propose tests or simplify a component. Run the tests and inspect the diff; record what you accepted or changed.

For each activity, record: date, prompt used, Code0 suggestion, your independent verification, outcome, and any changes you made.

## Known limitations
- No login, user accounts, or per-user task isolation (intentionally kept small for this assessment).
- No recurring tasks, notifications, or file attachments.
- MongoDB must be configured before API task operations work.
- Code0 usage documentation is a template until you complete and record real sessions.

## Submission checklist
- [ ] Run frontend and backend locally
- [ ] Configure and verify MongoDB
- [ ] Create, edit, filter, complete, and delete tasks
- [ ] Run backend tests
- [ ] Take real application screenshots
- [ ] Complete Code0 activity log based on actual use
- [ ] Create public GitHub repository and push project

## Screenshots and Demo

### TaskFlow Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png)

### Create and Edit Tasks
![Task Creation Form](screenshots/task-form.png)

### Task Filtering
![Task Filtering](screenshots/task-filters.png)

## Live Demo

**Frontend:** Deployment link coming soon

**Backend API:** Deployment link coming soon

**GitHub Repository:**  
https://github.com/chetanpatil90191/TaskFlow-MERN
