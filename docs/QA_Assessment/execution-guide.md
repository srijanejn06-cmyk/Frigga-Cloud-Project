# QA Execution Guide

## Scope and status

This pack covers two separate targets:

- CodeZero extension exploration in `test-cases.csv`.
- CampusTask application verification in `application-test-cases.csv`.

The cases began as test designs; current outcomes are recorded in the CSVs. The CampusTask cases have been executed and are marked Pass. The authentic `frigga.code0` CodeZero extension v2.3.2 is installed, but interactive activation, account/organization sign-in, and provider access have not been verified; its 30 cases remain Blocked. After the user completes the required VS Code sign-in/provider steps, append an attempt to `execution-log.csv` rather than overwriting prior records. Do not change a status, record an actual result, or attach evidence without execution.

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

## 3. Execute CodeZero cases

Use the installed `frigga.code0` CodeZero extension in the real VS Code window and the same repository revision for comparable runs. Open the CodeZero Activity Bar view. If needed, run **CodeZero: Sign In**, authenticate with the Frigga account, verify the email one-time code in the browser, and select the correct organization. In CodeZero Settings, configure a chat provider: sign in to OpenRouter or enter a key using the extension's secure UI (never paste keys into this log/chat), or use a supported agent CLI already installed and authenticated locally. Capture VS Code/extension versions, non-sensitive setup state, prompt, response summary, evidence, and limitations. Do not infer product behavior from package metadata. Keep tests Blocked until actual interactive access and required authorization are available.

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
