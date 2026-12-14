# CODEZERO-001 — QA suggestions do not account for native form constraints

- **Type:** Confirmed response-quality defect
- **Environment:** Windows 11 build 26300; VS Code 1.141.0; `frigga.code0` CodeZero AI IDE 2.3.2; local CampusTask workspace
- **Severity / priority:** Medium / P2
- **Reproducibility:** Reproduced in two submissions of the identical QA-test-discovery prompt
- **Evidence:** `evidence/CodeZero-activity-02-qa-test-discovery.png`
- **Retest:** Fail; the repeated answer continued to suggest UI steps that cannot produce the stated server-side validation result

## Reproduction

Prompt CodeZero twice:

> Review the Add New Task workflow in this local repository and propose 5 high-value QA test cases covering negative, validation, regression, and UI refresh behavior. For each give steps and expected result, citing the source paths. Do not edit files.

## Expected

Suggested test steps should be executable at the named layer and should distinguish browser-native validation from direct API validation.

## Actual

The responses suggested submitting the form with an empty required title and expected an HTTP 400 response from Express. The React title input has the HTML `required` attribute, so normal browser form submission is blocked before `saveTask` sends the request. They also suggested selecting `SuperHigh` in the priority control, although the UI select contains only Low, Medium, and High. The date suggestion entered an impossible date through an `<input type="date">`, which does not provide a normal path to send that invalid value.

These are test-design inaccuracies, not observed CampusTask defects. Direct API tests can still exercise the server-side validation cases.

## Independent source verification

- `client/src/App.jsx:122` declares the title input `required`.
- `client/src/App.jsx:125` limits the priority select to Low, Medium, and High.
- `client/src/App.jsx:126` uses `type="date"` for due date.
- `server/src/validation/taskValidation.js:40-54` validates title, priority, and date in the API.

## Impact and workaround

A tester following the proposed UI steps may expect a server response that the browser never sends, or may attempt impossible UI selections. Specify direct API requests for invalid server inputs and test browser-native validation separately.
