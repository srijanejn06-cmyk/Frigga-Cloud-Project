# Frigga Cloud Assessment — Submission Bundle

This folder is a sanitized, self-contained snapshot of the assessment project. `Project/` contains the MERN application source, setup and demo documentation, QA records/evidence, product-management deliverables, and the requirement-by-requirement checklist.

## Assessment navigation

| Workstream | Primary deliverables |
|---|---|
| Software Developer | [`Project/README.md`](./Project/README.md), [`Project/client/`](./Project/client/), [`Project/server/`](./Project/server/), [`Project/docs/demo-guide.md`](./Project/docs/demo-guide.md) |
| Software Testing | [`Project/docs/QA_Assessment/README.md`](./Project/docs/QA_Assessment/README.md), the CodeZero and application test CSVs, execution log, defect reports, environment report, and `Project/docs/QA_Assessment/evidence/` |
| Product Management | [`Project/docs/Product_Management/README.md`](./Project/docs/Product_Management/README.md), opportunities, three proposals, evidence-linked PRD, roadmap, user flow, and research-validation plan |
| Cross-cutting status | [`Project/docs/assessment-completion-checklist.md`](./Project/docs/assessment-completion-checklist.md) |

## Evidence and completion boundary

- The two `TC-APP-*` images are CampusTask application evidence. The three `CodeZero-activity-*` images are genuine CodeZero interaction evidence; neither set is relabelled as the other.
- CodeZero case totals: **4 Pass, 1 Fail, 25 Blocked**. The blocked cases were not run because this session exposed the signed-in Frigga setup portal but not the VS Code CodeZero Chat. The public team repository was also absent from the CodeZero Files view during the recorded interactions.
- Product opportunities are hypotheses. No participant interviews, surveys, or user feedback are claimed. The research plan includes a prospective protocol and intentionally empty results log.
- The original three assessment emails were not available in the workspace or current session attachments. The included checklist maps the requirement summaries supplied in the conversation; exact email-by-email verification remains blocked.

## Sanitization and local setup

The snapshot omits `.git`, dependency folders, generated `dist/` output, and the real local `server/.env`. Only `.env.example` placeholders are included; do not copy credentials into this bundle.

To run the application, see [`Project/README.md`](./Project/README.md). In brief, install dependencies from `Project/server` and `Project/client`, configure a local `server/.env` from the example with a MongoDB URI, run backend tests, build the client, then start both processes. No real secrets are needed for repository submission.

## Repository publication

The canonical public repository is [srijanejn06-cmyk/Frigga-Cloud-Project](https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project). The bundle is a submission copy; keep the checklist's COMPLETE / INCOMPLETE / BLOCKED distinctions intact.
