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

## Architecture

```mermaid
flowchart LR
  Browser[React + Vite browser UI] -->|HTTP / JSON| API[Express REST API]
  API --> Validate[Task validation]
  Validate --> Model[Mongoose Task model]
  Model --> DB[(MongoDB)]
  DB --> Model --> API --> Browser
```

The client owns task entry, search/filter, status changes, and dashboard presentation. The API validates request bodies and query filters before database operations. Mongoose persists task records in MongoDB. The client and API are separate npm applications; the API does not include user authentication or multi-user access control.

## Project structure
```text
client/                   React/Vite frontend and styles
server/src/               Express app, routes, model, validation, middleware
server/test/              Node.js API and validation tests
docs/QA_Assessment/       Test plans, actual results, defect records, evidence
docs/Product_Management/  Opportunities, proposals, PRD, roadmap, flows
README.md                 Setup, architecture, API, test, and demo documentation
```

### Explain the implementation

The React/Vite page gathers task input and calls the REST API. Express routes validate create/update bodies and list filters with the shared task validator, then use the Mongoose `Task` model for MongoDB reads and writes. The client refreshes from the API after mutations, so task state and dashboard counts survive a browser reload.

## Requirements
- Node.js 20.19+
- npm
- MongoDB Atlas connection string or local MongoDB

## Run locally
1. Open the project folder in VS Code.
2. In a backend terminal from the project root:
   ```powershell
   Set-Location .\server
   npm install
   Copy-Item .env.example .env
   ```
3. Edit `server/.env` and set `MONGODB_URI`.
   - For local MongoDB, use `mongodb://127.0.0.1:27017/campustask`.
   - Keep real connection strings only in ignored local `.env` files.
4. Start the API:
   ```bash
   npm run dev
   ```
5. In a second terminal from the project root, install and start the frontend:
   ```powershell
   Set-Location .\client
   npm install
   npm run dev
   ```
6. Open the local Vite URL shown in the terminal (normally `http://localhost:5173`).

The frontend expects the API at `http://localhost:5000/api`. Set `VITE_API_URL` in `client/.env` if the API runs elsewhere.

Optional frontend environment setup:
```powershell
Set-Location .\client
Copy-Item .env.example .env
```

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
From the project root, run the backend tests and audit:
```powershell
Set-Location .\server
npm test
npm audit --audit-level=low
```
Then build and audit the frontend:
```powershell
Set-Location ..\client
npm run build
npm audit --audit-level=low
```

The Node test suite exercises the same task validator used by the API and starts the Express app for HTTP health, validation, and error-response checks. It does not connect to MongoDB or exercise database-backed CRUD. Manual UI and database cases are listed in `docs/QA_Assessment/application-test-cases.csv`.

### Verified locally on 2026-12-14 (IST)
- Backend automated tests: 9 passed, 0 failed.
- Frontend production build: passed.
- Backend and frontend dependency audits: 0 vulnerabilities each.
- Local MongoDB-backed API CRUD, validation, search/filter, and error cases passed.
- Browser create/edit/status/search/filter/delete, responsive layout, modal keyboard use, and API error/retry checks passed.
- All 33 CampusTask QA cases passed. CodeZero testing recorded 4 Pass, 1 Fail (CODEZERO-001), and 25 Blocked because the current session exposes the signed-in Frigga portal but not the VS Code CodeZero Chat. The CodeZero test cases, execution log, defect report and screenshots are in `docs/QA_Assessment/`. The two original UI captures are application evidence; three additional screenshots are genuine CodeZero evidence.

## Screenshots and demo

The screenshots below are genuine CampusTask application captures, not CodeZero screenshots:

![CampusTask empty task board — application evidence](./docs/QA_Assessment/evidence/TC-APP-17-task-board-empty.png)

![CampusTask with a created task — application evidence](./docs/QA_Assessment/evidence/TC-APP-18-task-created.png)

See the [demo guide](./docs/demo-guide.md) for a short live walkthrough. Do not treat either image as CodeZero usage evidence.

Genuine CodeZero captures are [`CodeZero-activity-01-add-new-task-trace.png`](./docs/QA_Assessment/evidence/CodeZero-activity-01-add-new-task-trace.png), [`CodeZero-activity-02-qa-test-discovery.png`](./docs/QA_Assessment/evidence/CodeZero-activity-02-qa-test-discovery.png), and [`CodeZero-activity-03-product-experience.png`](./docs/QA_Assessment/evidence/CodeZero-activity-03-product-experience.png). They document three separate activities; they do not imply the complete test suite passed.

## Known limitations and evidence boundary

- Automated backend tests cover validator and Express HTTP behavior; they do not connect to MongoDB. Database-backed API and browser CRUD were verified manually and recorded in the QA execution log.
- The app has no authentication or per-user data isolation. Use it as the assessment/demo task board and do not enter sensitive information.
- CodeZero Chat returned four genuine read-only responses. Four cases passed, one failed due to inaccurate UI test guidance (CODEZERO-001), and 25 are Blocked pending interactive extension-chat access. The Files view showed no repositories connected to the team graph; prior activity used the local workspace. The product improvement candidates still need validation with users.

## Assessment deliverables
- QA execution instructions, Code0 cases, CampusTask cases, and templates: `docs/QA_Assessment/`
- Product opportunities, three proposals, roadmap and detailed evidence-linked answers PRD: `docs/Product_Management/`
- Prospective, not-yet-executed user research validation protocol: [`docs/Product_Management/research-validation-plan.md`](./docs/Product_Management/research-validation-plan.md)
- Demo walkthrough: [`docs/demo-guide.md`](./docs/demo-guide.md)
- Requirement-by-requirement status and remaining blockers: [`docs/assessment-completion-checklist.md`](./docs/assessment-completion-checklist.md)
- Confirmed fixed defect reports: [`docs/QA_Assessment/confirmed-bugs.md`](./docs/QA_Assessment/confirmed-bugs.md)

CampusTask execution results are developer verification, not a substitute for the Software Testing assessment. The testing assessment targets CodeZero itself. Its current results are TC-006, TC-010, TC-012 and TC-014 Pass; TC-017 Fail; 25 Blocked. See `docs/QA_Assessment/test-cases.csv` and `execution-log.csv`.

## CodeZero development-tool reflection

The authentic [CodeZero VS Code extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) (`frigga.code0`) was used for code understanding, QA discovery, repeatability, and product review. Prompts, response summaries, independent checks, and evidence are recorded in [`docs/QA_Assessment/code0-usage-reflection-template.md`](./docs/QA_Assessment/code0-usage-reflection-template.md). CodeZero did not generate, change, or debug application code, so no implementation activity is claimed.

## Assessment notes
This project folder has a credential-free local MongoDB configuration in ignored `server/.env`; it is not part of the submission. The public repository is [srijanejn06-cmyk/Frigga-Cloud-Project](https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project). The original three assessment emails were not available in the workspace or current session attachments; the checklist therefore maps the requirement summaries supplied in the conversation and marks exact email comparison as blocked. Keep the application screenshots and CodeZero screenshots clearly distinguished.
