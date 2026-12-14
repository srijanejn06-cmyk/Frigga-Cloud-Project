# CodeZero Usage Reflection — Actual Activities

## Environment and scope

On 2026-12-14 (IST), the authentic `frigga.code0` CodeZero AI IDE v2.3.2 was used in VS Code. The chat displayed `OpenRouter · free`. CodeZero's Files view said no repositories were connected to the team graph; its chat explicitly fell back to the open local CampusTask workspace. The interactions below used that local workspace. They do not establish remote/indexed-repository behavior or user-research findings.

## Activity 1 — Software development: trace Add New Task

- **Prompt:** “Trace Add New Task from React button through form submission, Express API, validation, Mongoose model and MongoDB save, then explain the UI refresh after success. Cite source file paths and lines; do not edit files.”
- **Actual response:** CodeZero traced the button to `openCreate`, form submit to `saveTask`, create-mode `POST /api/tasks`, Express route validation, `Task.create`, HTTP 201, then `setModal(false)` and `loadTasks()` issuing a GET to refresh state.
- **Independent verification:** Checked `client/src/App.jsx:4,31-36,53,59-65,103,120`, `server/src/app.js:10`, `server/src/routes/tasks.js:42-55`, `server/src/validation/taskValidation.js:29-55`, `server/src/models/Task.js:3-15`, and `server/src/server.js:8-15`. The claims matched. The MongoDB connection setup was independently confirmed in `server.js`.
- **Reflection:** Useful for quickly locating a cross-layer flow; the answer was source-grounded. No source was generated or changed, so this is a code-understanding activity, not a CodeZero-assisted implementation.
- **Evidence:** [`evidence/CodeZero-activity-01-add-new-task-trace.png`](./evidence/CodeZero-activity-01-add-new-task-trace.png).

## Activity 2 — Software testing: discover test cases

- **Prompt:** “Review the Add New Task workflow in this local repository and propose 5 high-value QA test cases covering negative, validation, regression, and UI refresh behavior. For each give steps and expected result, citing the source paths. Do not edit files.”
- **Actual response:** CodeZero suggested five cases including missing title, invalid priority, invalid due date, create refresh, and status refresh.
- **Independent verification:** The workflow and server-side validation references were checked against `client/src/App.jsx` and `server/src/validation/taskValidation.js`. The create/refresh trace was accurate, but some proposed UI steps could not exercise the stated server branches: the title input has native `required`, the priority select only offers Low/Medium/High, and the due date is an HTML date input. CodeZero nevertheless expected the blank title to be posted and an invalid enum/date to be selected through the UI.
- **Result/reflection:** This exposed a reproducible recommendation-quality defect, not an application defect. The same prompt was repeated; the infeasible validation guidance recurred. Finding **CODEZERO-001** is documented separately. For these negative cases, use direct API requests and test native browser validation separately.
- **Evidence:** [`evidence/CodeZero-activity-02-qa-test-discovery.png`](./evidence/CodeZero-activity-02-qa-test-discovery.png).

## Activity 3 — Software testing: repeat-prompt consistency

- **Prompt:** The identical Activity 2 prompt was submitted a second time.
- **Actual response and verification:** The answer changed the order and labels of suggested cases, but repeated the same core POST, validation, Mongoose create, and React refresh facts. Independent source checks confirmed those core facts. The inaccurate UI validation guidance recurred and is recorded as a fail under TC-017; core-flow consistency passed TC-014.
- **Reflection:** Repetition preserved core workflow facts, but did not make the test recommendations reliable. Output variation and the repeated inaccurate steps should be considered when using generated QA suggestions.
- **Evidence:** The first response is captured in Activity 2's screenshot; the repeat was observed in the same CodeZero chat but was not separately captured.

## Activity 4 — Product management: review observed product experience

- **Prompt:** “As a product manager, assess only the CodeZero experience visible in this session: it reported no indexed repositories and used the local workspace, then returned source citations for a cross-file answer. What is directly observed, what remains unverified, and what are three improvements with validation plans? Do not claim user research or features not evidenced here. Do not edit files.”
- **Actual response:** CodeZero separated observed behavior from unverified runtime, UI, test, and user-experience aspects, then proposed local-repository detection, citation navigation, and an in-chat test/build action with validation ideas.
- **Independent verification/reflection:** The Files panel did display no connected repositories; the chat reported local-workspace fallback and returned source paths. This supports a single-session observation, not a user-validated finding. Whether the suggested capabilities already exist, whether citations are navigable, and whether users want these changes remain unverified. The proposals are retained as hypotheses pending product discovery.
- **Evidence:** [`evidence/CodeZero-activity-03-product-experience.png`](./evidence/CodeZero-activity-03-product-experience.png).

## Overall

Four genuine CodeZero interactions are recorded (workflow trace, QA discovery, repeated prompt, product review). The resulting outputs and source checks informed the Software Development, Software Testing, and Product Management records. They do not represent CodeZero-assisted code changes, completion of all 30 CodeZero tests, or user research.

## Current access check — 2026-12-14, 22:53 IST

The shared Frigga browser page displayed the signed-in setup portal and stated that the CodeZero plan is active. It did not expose the VS Code extension chat or a way to send a CodeZero prompt. No new CodeZero prompt or test was attempted through the portal or a substitute tool. The 25 unexecuted cases are marked **Blocked** with this access limitation in `test-cases.csv` and `execution-log.csv`. Remote/indexed-repository cases also require the team repository connection, which was absent in the earlier Files view.
