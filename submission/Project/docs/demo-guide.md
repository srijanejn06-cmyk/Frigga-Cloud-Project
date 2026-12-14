# CampusTask Demo Guide

## Demo environment

- Node.js 20.19+ and npm
- Local MongoDB running on `127.0.0.1:27017` or a private Atlas URI
- Backend `.env` configured locally (never publish it)
- Client available at `http://localhost:5173`
- API health endpoint at `http://localhost:5000/api/health`

The checked-in `.env.example` files contain placeholders only. The local `server/.env` is ignored by Git and must not be shared.

## Start the application

Terminal 1:

```powershell
Set-Location .\server
npm install
npm run dev
```

Terminal 2:

```powershell
Set-Location .\client
npm install
npm run dev
```

Open `http://localhost:5173` after the API reports a successful MongoDB connection. If using a different browser origin or API host, set `CLIENT_ORIGIN` and `VITE_API_URL` in the corresponding local environment files before starting each process.

## Suggested five-minute demo

1. Show the empty board and dashboard counts.
2. Create a task with a title, subject, description, High priority, and due date.
3. Show the card and dashboard count; search by title or subject.
4. Filter by status and priority.
5. Edit the task, then change its status to Completed.
6. Reload the page to demonstrate data loaded from MongoDB.
7. Delete the disposable task and confirm the board returns to empty.

Use temporary, non-sensitive task data only. Do not display database credentials or private account data.

## Evidence captured during actual verification

- [`TC-APP-17-task-board-empty.png`](./QA_Assessment/evidence/TC-APP-17-task-board-empty.png) — live empty board after disposable verification records were removed.
- [`TC-APP-18-task-created.png`](./QA_Assessment/evidence/TC-APP-18-task-created.png) — live board with a task created and updated in the browser.

These are real application captures. They do not represent Code0 usage.
