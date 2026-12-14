# Frigga Cloud Internship Assessment Checklist

## Assessment source and status key

This checklist maps the three internship requirement briefs supplied in the conversation on 2026-12-14. The Software Testing assessment targets **CodeZero itself**, not the quality of the CampusTask repository. The public CampusTask repository is selected as the CodeZero workspace, but its application test results are reported separately as Software Developer verification.

- **COMPLETE** — deliverable or check has genuine supporting evidence.
- **INCOMPLETE** — a deliverable remains to be finished or needs review.
- **BLOCKED** — a required external interaction, account authorization, or evidence is not available in this session.

## 1. Software Developer Intern

| Requirement | Status | Evidence / remaining work |
|---|---|---|
| Functional MERN application using MongoDB, Express, React, and Node.js | COMPLETE | React/Vite client, Express API, Mongoose model, and MongoDB persistence are implemented. |
| Practical workflows, React frontend, backend APIs, and MongoDB integration | COMPLETE | Create/read/update/delete, status, priority, due date, search/filter, dashboard, and persistence were verified through API and browser checks. |
| Validation, error handling, clean architecture, maintainability | COMPLETE | Shared server task validation, route/model separation, API error handling, startup configuration checks, accessible dialog behavior, and UI load/retry handling are documented and exercised. |
| Major workflow, API, and database testing; fix defects and document limitations | COMPLETE | 33/33 application cases passed; backend tests 9/9; production build passed; local database-backed workflows and service smoke checks passed. Two observed, fixed **application** defects and retests are in [`confirmed-bugs.md`](./QA_Assessment/confirmed-bugs.md). Limitations are documented in the root README. |
| README requirement 1 — project overview and functionality | COMPLETE | Root README summarizes the purpose and supported task workflows. |
| README requirement 2 — technology stack | COMPLETE | React/Vite, Node.js, Express, MongoDB, and Mongoose are listed. |
| README requirement 3 — architecture and project organization | COMPLETE | Mermaid request/data flow, layer explanation, and repository structure are in the root README. |
| README requirement 4 — prerequisites and dependencies | COMPLETE | Node.js, npm, and MongoDB requirements and package locations are documented. |
| README requirement 5 — setup and environment configuration | COMPLETE | Local/Atlas guidance, `.env.example`, local MongoDB URI example, and client API URL are documented. |
| README requirement 6 — run instructions | COMPLETE | Separate backend and frontend commands are documented. |
| README requirement 7 — API reference and validation/error behavior | COMPLETE | Endpoint table, task example, validation boundaries, and common error responses are documented. |
| README requirement 8 — testing, results, and known limitations | COMPLETE | Automated commands, actual verification summary, database-test scope, and application limitations are recorded. |
| README requirement 9 — screenshots/demo and 3–5 genuine CodeZero development activities | INCOMPLETE | Application screenshots, three CodeZero activity screenshots, and a CodeZero activity log are present. CodeZero was used for code understanding, not to change/debug application code; the strict development-activity requirement remains unmet. |
| 3–5 genuine CodeZero development activities | INCOMPLETE | Four genuine CodeZero interactions are logged across code understanding, QA discovery/repeatability, and product review. No implementation or debugging was performed with CodeZero, so these are not misrepresented as development changes. |
| Enable the student to understand and explain the implementation | COMPLETE | README architecture walkthrough, API table, source layout, setup, and demo guide provide the explanation material; review/rehearsal is a student preparation step. |

## 2. Software Test Engineer Intern

| Requirement | Status | Evidence / remaining work |
|---|---|---|
| Test CodeZero itself, not the selected application's quality | INCOMPLETE | Four cases passed, one failed with report CODEZERO-001, and 25 remain Not Run. CampusTask results remain separate developer verification. |
| Use a public GitHub repository as the CodeZero environment | INCOMPLETE | The public repository is accessible, but CodeZero's Files view showed no team-graph repositories. The assistant used the open local checkout; remote/indexed repository behavior remains untested. |
| Record OS, VS Code, and CodeZero versions | COMPLETE | Environment report records Windows 11 build 26300, VS Code 1.141.0, and installed `frigga.code0` CodeZero AI IDE 2.3.2. |
| Prepare at least 25 meaningful cases with required fields | COMPLETE | 30 CodeZero cases include IDs, scenario, preconditions, steps, expected result, actual result, and status in [`test-cases.csv`](./QA_Assessment/test-cases.csv). |
| Cover every category in the supplied test brief and provide a scenario matrix | COMPLETE | The 30-case suite and [`scenario-coverage-matrix.md`](./QA_Assessment/scenario-coverage-matrix.md) cover setup/authentication, repository understanding, file/function/dependency analysis, context/accuracy, usability, reliability/recovery, permissions, and evidence. Current results are 4 Pass, 1 Fail, and 25 Not Run. |
| Record genuine CodeZero results with Pass/Fail/Blocked | INCOMPLETE | TC-006, TC-010, TC-012, TC-014 are Pass; TC-017 is Fail; 25 are Not Run. Results are in the case file and execution log. |
| Identify/reproduce CodeZero defects and provide individual reports with severity, priority, and evidence | COMPLETE | Reproduced recommendation-quality defect CODEZERO-001 has severity/priority, reproduction, source verification, and screenshot evidence. No other unobserved defects are asserted. |
| Separate defects, usability improvements, and feature requests | COMPLETE | The CodeZero triage document separates these categories and distinguishes hypotheses from confirmed findings. |
| Retest and regression after CodeZero defect fixes | BLOCKED | CODEZERO-001 concerns CodeZero's response behavior; no product fix is available in this repository to retest. CampusTask regression retests are separately documented. |
| Include 3–5 genuine CodeZero testing examples and independent verification | COMPLETE | Four genuine interactions are recorded with prompt, response summary, independent checks, and evidence; not all 30 test cases are complete. |
| QA environment report and evidence-recording documentation | COMPLETE | The environment report, execution guide, and evidence rules are recorded. |
| Genuine CodeZero screenshots and evidence | COMPLETE | Three genuine CodeZero screenshots are separately named; the two original CampusTask screenshots remain clearly labelled application-only. |

## 3. Product Management Intern

| Requirement | Status | Evidence / remaining work |
|---|---|---|
| Explore CodeZero from a developer's perspective and prepare product experience report | COMPLETE | Four real interactions are documented with limitations. CodeZero used the local workspace because its team graph was empty; findings are not presented as user research. |
| Identify at least 10 genuine improvement opportunities with problem, impact, feasibility, and priority | INCOMPLETE | Twelve candidates are documented and PO-11 is tied to an observed local-vs-indexed scope gap. Frequency, impact, user need, and overlap with existing Graph/Functions require user validation. |
| Select strongest three and prepare detailed feature proposals | COMPLETE | Three proposals include problems, target users, solution, workflow, benefits, technical dependencies, MVP direction, proposed measures, risks, and validation gates in [`feature-proposals.md`](./Product_Management/feature-proposals.md). They remain hypotheses pending product discovery. |
| Full PRD for strongest proposal | COMPLETE | Evidence-Linked Answers PRD includes personas, user stories, functional/non-functional requirements, journey, wireframe, linked workflow diagram, milestones, metrics, and acceptance criteria. |
| Include GitHub repository used and 3–5 genuine CodeZero usage examples | COMPLETE | Public repository identified; four genuine interactions with reflections/evidence recorded. The actual assistant session used the local workspace, not a connected team graph. |

## 4. Repository, privacy, and submission

| Requirement | Status | Evidence / remaining work |
|---|---|---|
| Verify public GitHub repository and required files | COMPLETE | Public `main` and root, client, server, test, QA, Product Management, checklist, and evidence paths were verified through GitHub. |
| Ensure no credentials/secrets are committed | COMPLETE | No real `.env` is tracked; local `server/.env` is ignored. Example environment files contain placeholders. |
| Run application and available tests | COMPLETE | Current MongoDB service, API, and client responded; database list was empty after cleanup. Automated tests, build, and dependency audits passed. |
| Preserve existing application screenshots and label their scope | COMPLETE | `TC-APP-17-task-board-empty.png` and `TC-APP-18-task-created.png` remain in the QA evidence folder and are labelled application-only throughout the docs. |
| Latest CodeZero activity updates included in public repository | COMPLETE | Commit `9884351` is pushed to public `main`; GitHub confirms the defect report and all three CodeZero screenshots, alongside both original application screenshots. |

## Final status and remaining student actions

The application and available app validation are complete; four genuine CodeZero interactions, three activity screenshots, a source-verified CodeZero defect, and the product proposal/PRD drafts are recorded. **The assessments are not fully complete**: 25 CodeZero cases remain Not Run, CodeZero-assisted implementation activities were not performed, and product opportunities need user validation.

1. Execute the remaining 25 CodeZero cases where safe/possible; record actual results only. The disconnected team graph blocks remote/index-specific tests; do not mark them passed based on local fallback.
2. If CodeZero is used for any actual code implementation/debugging, append that genuine work to the development activity log. No code change is needed solely to manufacture activity.
3. Validate the 12 product hypotheses with target users and check whether existing Graph/Functions capabilities already solve them.
4. Keep the two application screenshots and three CodeZero screenshots labelled distinctly when preparing the final submission.
