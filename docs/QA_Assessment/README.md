# QA Assessment Pack

This folder contains a test plan for the CodeZero VS Code extension and the CampusTask MERN application.

## Files

- [`execution-guide.md`](./execution-guide.md) — setup, execution, evidence and result-recording rules.
- [`test-cases.csv`](./test-cases.csv) — Code0 extension test designs.
- [`application-test-cases.csv`](./application-test-cases.csv) — CampusTask API and UI test designs.
- [`execution-log.csv`](./execution-log.csv) — append one row for each actual attempt.
- [`environment-report-template.md`](./environment-report-template.md) — environment capture.
- [`bug-report-template.md`](./bug-report-template.md) — reproducible issue reporting.
- [`CODEZERO-001-invalid-ui-test-guidance.md`](./CODEZERO-001-invalid-ui-test-guidance.md) — independently verified CodeZero response-quality defect.
- [`codezero-findings-triage.md`](./codezero-findings-triage.md) — separates CodeZero defects, usability improvements, and feature requests; application defects are explicitly out of CodeZero scope.
- [`code0-usage-reflection-template.md`](./code0-usage-reflection-template.md) — record actual Code0 use only.

**Scope and integrity note:** The Software Testing assessment is CodeZero itself; the CampusTask suite is separate developer verification and is not substituted for CodeZero testing. Four genuine CodeZero interactions were recorded. TC-006, TC-010, TC-012, and TC-014 are Pass; TC-017 is Fail due to reproducibly infeasible UI test guidance (report CODEZERO-001); the remaining 25 cases are Blocked because the current session exposes the signed-in Frigga portal but not the VS Code CodeZero Chat needed to run them.

Official extension: [CodeZero on the VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0).

## Execution record — 2026-12-14 (IST)

- CampusTask app cases: 33/33 passed on the local Windows/MongoDB/Edge setup. The CSV includes 33 cases with steps, expected and actual results, status, and evidence references; the execution log records actual runs.
- Backend automated tests: 9 passed, 0 failed. Client production build succeeded. Backend and frontend dependency audits each reported 0 vulnerabilities.
- Database-backed HTTP checks covered create/read/list/update/delete, defaults, search and filters, maximum field lengths, literal search punctuation, malformed JSON, partial updates, and CORS preflight. Temporary records were deleted.
- Browser checks covered empty state, task creation/edit/status/filter/delete, responsive layout, modal keyboard use, and API error/retry recovery.
- Genuine **application-only** screenshots: [`TC-APP-17-task-board-empty.png`](./evidence/TC-APP-17-task-board-empty.png) and [`TC-APP-18-task-created.png`](./evidence/TC-APP-18-task-created.png). These are not CodeZero evidence.
- Confirmed fixed defects and observed retests are documented in [`confirmed-bugs.md`](./confirmed-bugs.md). No open application defect was reproduced in these checks.
- CodeZero cases: TC-006, TC-010, TC-012 and TC-014 Pass; TC-017 Fail (CODEZERO-001); 25 Blocked for lack of interactive extension-chat access in this session. Four genuine prompts/responses and checks are documented in [`code0-usage-reflection-template.md`](./code0-usage-reflection-template.md). The three CodeZero screenshots are distinct from the two application-only images. The Files view showed no repositories connected to the team graph; responses used the local workspace.
- Additional CodeZero results: TC-006 verified local-workspace fallback; TC-010 verified a function trace; TC-014 repeated the same prompt and found core facts stable; TC-017 failed after source review identified invalid UI steps in two answers. See [`CODEZERO-001-invalid-ui-test-guidance.md`](./CODEZERO-001-invalid-ui-test-guidance.md), the reflection, and additional evidence images. TC-017 is a CodeZero answer-quality issue, not a CampusTask defect.
- Execution timestamps were not captured for each individual operation; the CSV records the verified local session date and timezone (IST), not fabricated per-case times.
- The source and evidence were pushed to the public [Frigga-Cloud-Project repository](https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project).
- The original three assessment emails were not available in the workspace or current session attachments; the checklist maps the user-provided requirement summaries, not exact email wording.

The browser check initially exposed the missing React Vite plugin and dialog focus handling; both were fixed and re-tested. Their reports distinguish actual observations from screenshots: no failure-state screenshot was saved.
