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
| README requirement 9 — screenshots/demo and 3–5 genuine CodeZero development activities | INCOMPLETE | The two genuine application screenshots and demo guide are present and explicitly labelled application-only. CodeZero activities are not genuine until performed; see the blocked CodeZero row below. |
| 3–5 genuine CodeZero development activities | BLOCKED | Authentic `frigga.code0` v2.3.2 is installed, but CodeZero has not been interacted with in the VS Code UI, authenticated, or used to develop the app. The activity log contains prompts only, not claimed results. |
| Enable the student to understand and explain the implementation | COMPLETE | README architecture walkthrough, API table, source layout, setup, and demo guide provide the explanation material; review/rehearsal is a student preparation step. |

## 2. Software Test Engineer Intern

| Requirement | Status | Evidence / remaining work |
|---|---|---|
| Test CodeZero itself, not the selected application's quality | BLOCKED | The scope is explicitly recorded in [`codezero-findings-triage.md`](./QA_Assessment/codezero-findings-triage.md). No CodeZero UI test has run. CampusTask results are separated as developer verification only. |
| Use a public GitHub repository as the CodeZero environment | INCOMPLETE | Public repository [srijanejn06-cmyk/Frigga-Cloud-Project](https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project) is accessible and selected, but it has not yet been explored through CodeZero. |
| Record OS, VS Code, and CodeZero versions | COMPLETE | Environment report records Windows 11 build 26300, VS Code 1.141.0, and installed `frigga.code0` CodeZero AI IDE 2.3.2. |
| Prepare at least 25 meaningful cases with required fields | COMPLETE | 30 CodeZero cases include IDs, scenario, preconditions, steps, expected result, actual result, and status in [`test-cases.csv`](./QA_Assessment/test-cases.csv). |
| Cover every category in the supplied test brief and provide a scenario matrix | COMPLETE | The 30-case suite and [`scenario-coverage-matrix.md`](./QA_Assessment/scenario-coverage-matrix.md) cover setup/authentication, repository understanding, file/function/dependency analysis, context/accuracy, usability, reliability/recovery, permissions, and evidence. Actual execution remains blocked. |
| Record genuine CodeZero results with Pass/Fail/Blocked | BLOCKED | All 30 cases are correctly marked Blocked with the current access prerequisite. No assistant result is fabricated. |
| Identify/reproduce CodeZero defects and provide individual reports with severity, priority, and evidence | BLOCKED | No CodeZero behavior has been exercised, so no CodeZero defect is asserted. The bug template is ready. The two reports in `confirmed-bugs.md` are CampusTask developer defects, not CodeZero findings. |
| Separate defects, usability improvements, and feature requests | COMPLETE | The CodeZero triage document separates these categories and distinguishes hypotheses from confirmed findings. |
| Retest and regression after CodeZero defect fixes | BLOCKED | No CodeZero defect has been reproduced; no CodeZero retest is applicable yet. Application defect retests are separately documented. |
| Include 3–5 genuine CodeZero testing examples and independent verification | BLOCKED | Five prompts and verification approaches are prepared in the reflection template, but no CodeZero prompt/response/source verification has occurred. |
| QA environment report, screenshots, and evidence documentation | COMPLETE | Environment and evidence rules are recorded. The two existing screenshots are genuine **application evidence only**, not CodeZero evidence. |

## 3. Product Management Intern

| Requirement | Status | Evidence / remaining work |
|---|---|---|
| Explore CodeZero from a developer's perspective and prepare product experience report | BLOCKED | The installed manifest and bundled README were inspected; this is not hands-on product use. Frigga sign-in, organization connection, provider setup, and UI workflows remain unverified. |
| Identify at least 10 genuine improvement opportunities with problem, impact, feasibility, and priority | BLOCKED | 12 candidates with problem, impact, feasibility, priority, and type hypotheses are documented in [`opportunities.md`](./Product_Management/opportunities.md). They are explicitly unvalidated; several may already be covered by declared Graph/Functions features. Validate through CodeZero use and target-user evidence before calling them genuine. |
| Select strongest three and prepare detailed feature proposals | COMPLETE | Three proposals include problems, target users, solution, workflow, benefits, technical dependencies, MVP direction, proposed measures, risks, and validation gates in [`feature-proposals.md`](./Product_Management/feature-proposals.md). They remain hypotheses pending product discovery. |
| Full PRD for strongest proposal | COMPLETE | Evidence-Linked Answers PRD includes personas, user stories, functional/non-functional requirements, journey, wireframe, linked workflow diagram, milestones, metrics, and acceptance criteria. |
| Include GitHub repository used and 3–5 genuine CodeZero usage examples | INCOMPLETE | The selected public repository is named in the product experience report. Genuine usage examples are not yet possible; no CodeZero activity is claimed. |

## 4. Repository, privacy, and submission

| Requirement | Status | Evidence / remaining work |
|---|---|---|
| Verify public GitHub repository and required files | COMPLETE | Public `main` and root, client, server, test, QA, Product Management, checklist, and evidence paths were verified through GitHub. |
| Ensure no credentials/secrets are committed | COMPLETE | No real `.env` is tracked; local `server/.env` is ignored. Example environment files contain placeholders. |
| Run application and available tests | COMPLETE | Current MongoDB service, API, and client responded; database list was empty after cleanup. Automated tests, build, and dependency audits passed. |
| Preserve existing application screenshots and label their scope | COMPLETE | `TC-APP-17-task-board-empty.png` and `TC-APP-18-task-created.png` remain in the QA evidence folder and are labelled application-only throughout the docs. |
| Latest assessment updates committed and pushed | COMPLETE | All current assessment updates are committed and pushed to public `main`; the final local and remote refs were verified equal. |

## Final status and remaining student actions

The application, documentation, QA case design, product proposal/PRD drafts, repository checks, and all locally possible verification are complete. **The assessments are not fully complete** because all requirements needing authentic CodeZero interaction or evidence remain blocked or incomplete.

1. In VS Code, open the CodeZero Activity Bar view. Run **CodeZero: Sign In** if prompted; sign in using the Frigga account, complete the email one-time code in the browser, and choose the correct organization. Do not send passwords, one-time codes, or API keys in chat.
2. Configure a chat provider in CodeZero Settings: connect/sign in to OpenRouter, enter an OpenRouter key only through the extension's secure UI (stored in the system keychain), or select a supported agent CLI that is already installed and authenticated locally. Without provider access, chat activities may not run even after Frigga sign-in.
3. Tell the assistant when the CodeZero UI is open and whether Frigga sign-in, organization selection, and provider connection succeeded. If an authorization prompt/error remains, share a sanitized screenshot or its exact text with secrets/account identifiers removed. Then execute the 30 cases and record actual results, 3–5 activities per assessment where required, independent verification, and genuine CodeZero screenshots.
4. Validate the 12 product hypotheses with hands-on CodeZero workflows and target users; revise opportunities/proposals if existing Graph/Functions capabilities already address them.
5. Submit the public repository URL and the two application screenshots as application evidence only. Do not submit them as CodeZero evidence.
