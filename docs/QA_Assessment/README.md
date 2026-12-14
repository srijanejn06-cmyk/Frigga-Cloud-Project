# QA Assessment Pack

This folder contains a test plan for both the Code0 VS Code extension exploration and the CampusTask MERN application.

## Files

- [`execution-guide.md`](./execution-guide.md) — setup, execution, evidence and result-recording rules.
- [`test-cases.csv`](./test-cases.csv) — Code0 extension test designs.
- [`application-test-cases.csv`](./application-test-cases.csv) — CampusTask API and UI test designs.
- [`execution-log.csv`](./execution-log.csv) — append one row for each actual attempt.
- [`environment-report-template.md`](./environment-report-template.md) — environment capture.
- [`bug-report-template.md`](./bug-report-template.md) — reproducible issue reporting.
- [`code0-usage-reflection-template.md`](./code0-usage-reflection-template.md) — record actual Code0 use only.

**Integrity note:** The Code0 cases are blocked and no Code0 behavior is claimed. CampusTask automated and browser/API outcomes below were observed in this session and recorded separately; no unobserved defects are asserted.

## Execution record — 2026-12-14 (IST)

- CampusTask app cases: 33/33 passed on the local Windows/MongoDB/Edge setup. The CSV includes 33 cases with steps, expected and actual results, status, and evidence references; the execution log records actual runs.
- Backend automated tests: 9 passed, 0 failed. Client production build succeeded. Backend and frontend dependency audits each reported 0 vulnerabilities.
- Database-backed HTTP checks covered create/read/list/update/delete, defaults, search and filters, maximum field lengths, literal search punctuation, malformed JSON, partial updates, and CORS preflight. Temporary records were deleted.
- Browser checks covered empty state, task creation/edit/status/filter/delete, responsive layout, modal keyboard use, and API error/retry recovery.
- Genuine screenshots: [`TC-APP-17-task-board-empty.png`](./evidence/TC-APP-17-task-board-empty.png) and [`TC-APP-18-task-created.png`](./evidence/TC-APP-18-task-created.png).
- Confirmed fixed defects and observed retests are documented in [`confirmed-bugs.md`](./confirmed-bugs.md). No open application defect was reproduced in these checks.
- Code0: 30/30 cases are Blocked. The only Code0-branded Marketplace match inspected (`Code0.code0-custom` 0.1.0) describes itself as a custom theme and has no commands; it was uninstalled. No assistant product, login, or Code0 session was available, so no Code0 behavior is claimed.
- Execution timestamps were not captured for each individual operation; the CSV records the verified local session date and timezone (IST), not fabricated per-case times.
- The source and evidence were pushed to the public [Frigga-Cloud-Project repository](https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project).

The browser check initially exposed the missing React Vite plugin and dialog focus handling; both were fixed and re-tested. Their reports distinguish actual observations from screenshots: no failure-state screenshot was saved.
