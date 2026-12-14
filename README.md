# CampusTask — Student Task Management System

A full-stack MERN application for students to organise assignments, coursework and deadlines.

## Features
- Create, view, edit and delete tasks
- Track task status: Pending, In Progress, Completed
- Set priority and due date
- Search tasks and filter by status / priority
- Dashboard summaries for total, pending, in-progress and completed tasks
- Server-side validation and consistent API errors
- MongoDB persistence through Mongoose
- Responsive interface

## Technology
React + Vite, Node.js, Express.js, MongoDB, Mongoose.

## Project structure
```text
campustask/
  client/                 React frontend
  server/                 Express API
  docs/                   Assessment documentation
  README.md
```

## Requirements
- Node.js 20.19+
- npm
- MongoDB Atlas connection string or local MongoDB

## Run locally
1. Open the project folder in VS Code.
2. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```
3. Create `server/.env` using `.env.example` and set `MONGODB_URI`.
4. Start the API:
   ```bash
   npm run dev
   ```
5. In another terminal, install and start the frontend:
   ```bash
   cd client
   npm install
   npm run dev
   ```
6. Open the local Vite URL shown in the terminal (normally `http://localhost:5173`).

The frontend expects the API at `http://localhost:5000/api`. Set `VITE_API_URL` in `client/.env` if the API runs elsewhere.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | List tasks; supports `q`, `status`, `priority` |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Example task
```json
{
  "title": "Complete database assignment",
  "description": "Finish schema and query exercises",
  "subject": "DBMS",
  "priority": "High",
  "status": "In Progress",
  "dueDate": "2026-12-20"
}
```

## Validation and error handling
- Title is required and limited to 100 characters.
- Description is limited to 500 characters.
- Priority and status are restricted to supported values.
- Invalid MongoDB IDs return 400.
- Missing records return 404.
- API errors use `{ "message": "..." }`.
- MongoDB connection failures are reported at server startup.

## Testing
Run backend tests:
```bash
cd server
npm test
```
The Node test suite exercises the same task validator used by the API and starts the Express app for HTTP health, validation, and error-response checks. It does not connect to MongoDB or exercise database-backed CRUD. Use `cd client && npm run build` to verify the frontend production bundle. Manual UI and database cases are listed in `docs/QA_Assessment/application-test-cases.csv`.

### Verified locally on 2026-12-14 (IST)
- Backend automated tests: 9 passed, 0 failed.
- Frontend production build: passed.
- Backend and frontend dependency audits: 0 vulnerabilities each.
- Local MongoDB-backed API CRUD, validation, search/filter, and error cases passed.
- Browser create/edit/status/search/filter/delete, responsive layout, modal keyboard use, and API error/retry checks passed.
- All 33 CampusTask QA cases passed. The authentic `frigga.code0` CodeZero extension v2.3.2 is installed, but account authorization and interactive assistant access have not been verified; all 30 CodeZero cases remain Blocked. The test cases and captured outcomes are in `docs/QA_Assessment/`; the two existing genuine UI captures are application evidence only, not CodeZero evidence.

## Assessment deliverables
- QA execution instructions, Code0 cases, CampusTask cases, and templates: `docs/QA_Assessment/`
- Product opportunities, three proposals, roadmap and detailed evidence-linked answers PRD: `docs/Product_Management/`
- Demo walkthrough: [`docs/demo-guide.md`](./docs/demo-guide.md)
- Requirement-by-requirement status and remaining blockers: [`docs/assessment-completion-checklist.md`](./docs/assessment-completion-checklist.md)
- Confirmed fixed defect reports: [`docs/QA_Assessment/confirmed-bugs.md`](./docs/QA_Assessment/confirmed-bugs.md)

CampusTask execution results are recorded in the QA CSVs. CodeZero cases remain Blocked pending interactive VS Code access and Frigga account/provider authorization; package metadata inspection is not assistant use. Do not record unobserved outcomes as Pass/Fail.

## Code0 development-tool reflection
Complete the activity log in `docs/code0-development-log.md` only after performing the corresponding actions in CodeZero. Record the prompt, output summary and independent verification. Do not claim an activity that was not performed.

## Assessment notes
This project folder has a credential-free local MongoDB configuration in ignored `server/.env`; it is not part of the submission. The assessment is committed and pushed to the public repository [srijanejn06-cmyk/Frigga-Cloud-Project](https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project). The authentic CodeZero extension is installed, but its account connection and runtime behavior are not yet verified.
