# QA Execution Guide

## Scope and status

This pack covers two separate targets:

- Code0 extension exploration in `test-cases.csv`.
- CampusTask application verification in `application-test-cases.csv`.

The cases began as test designs; current outcomes are recorded in the CSVs. The CampusTask cases have been executed and are marked Pass. Code0 cases are Blocked because the actual assistant extension was not available. For future runs, append a new attempt to `execution-log.csv` rather than overwriting the existing record. Do not change a status, record an actual result, or attach evidence without execution. A test that cannot be attempted is Blocked with the missing prerequisite recorded; it is not a Pass or Fail.

## 1. Record the environment

Complete `environment-report-template.md` before execution. For CampusTask, include Node/npm versions, browser and OS, the tested commit if available, MongoDB mode (local/Atlas), and whether the client and API were started from this checkout. Never put database credentials, tokens, or private connection strings in evidence.

## 2. Run the application checks

Use Node.js 20.19 or newer for the server (Mongoose 9 requirement). From the project root, install each package set and run the automated checks:

```powershell
Set-Location .\server
npm install
npm test
Set-Location ..\client
npm install
npm run build
```

These automated checks cover backend task validation and frontend production compilation. They do **not** substitute for running the browser workflows or testing persistence against MongoDB.

For manual browser/API cases:

1. Configure `server/.env` from `.env.example` with a reachable MongoDB URI.
2. Start the API in a terminal: `Set-Location .\server; npm run dev`.
3. In a second terminal, start the UI: `Set-Location .\client; npm run dev`.
4. Open the Vite URL and execute the app cases using disposable test tasks.
5. Verify create/read/update/delete persistence and API behavior; remove test data afterward.

## 3. Execute Code0 cases

Use the real Code0-enabled VS Code environment and the same repository revision for comparable runs. Capture the VS Code and extension versions, account/setup state, prompt, response summary, evidence, and any relevant limitations. Do not paste credentials or confidential repository content into the log. If Code0 is unavailable, record the affected case as Blocked and why; do not infer product behavior from source code in this repository.

## 4. Record results

For each attempt, update `execution-log.csv` with the test case, attempt number, test date and timezone (include a timestamp when actually captured), environment, actual observable behavior, status, evidence filename, and concise notes. If recording results retrospectively without an exact timestamp, record only the known date and state that limitation; do not invent a time. Use:

- **Pass:** All stated expected results were observed.
- **Fail:** A reproducible difference from the expected result was observed; create a bug report and link its ID.
- **Blocked:** A prerequisite prevented execution; name the prerequisite.
- **Not Run:** No attempt has been made.

Keep the original expected result intact. Record actual behavior separately, including when it matches expectation. One execution row represents one attempt; retain repeat attempts rather than overwriting them.

## 5. Report defects responsibly

Use `bug-report-template.md` only for an observed, reproducible failure. Include exact steps, expected and actual outcomes, reproducibility, environment, impact, and sanitized evidence. Label a suggestion as an improvement or feature request rather than a confirmed defect. Do not report a Code0 answer as a defect without independently checking its source claim and repeating the prompt.

## Evidence naming

Use a neutral, sortable scheme such as `TC-APP-03_2026-12-14_attempt-1.png`. Before sharing, inspect screenshots for account names, tokens, private source, local paths, or database details and redact sensitive information.
