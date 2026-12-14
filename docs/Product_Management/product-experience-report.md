# Product Experience Report — Code0

## Product framing
Code0 is presented in the assessment brief as an AI-native engineering workspace intended to help developers and AI coding agents understand software projects and codebases.

## Public repository selected for exploration

[srijanejn06-cmyk/Frigga-Cloud-Project](https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project) is the public GitHub workspace selected for CodeZero testing. It contains a React client, Express/MongoDB API, tests, and product documentation. One CodeZero prompt traced the open local workspace; CodeZero's Files view showed no team-graph repositories connected, so this is not evidence of indexed GitHub-repository behavior.

## Execution status
The authentic `frigga.code0` CodeZero AI IDE extension v2.3.2 was used in VS Code for a source trace, QA discovery, repeat-prompt check, and product-experience review. The chat displayed `OpenRouter · free`; the Files view said no repositories were connected to the team graph, and chat reported using the open local workspace. Four prompts/responses, independent checks, and screenshots are recorded in [`../QA_Assessment/code0-usage-reflection-template.md`](../QA_Assessment/code0-usage-reflection-template.md). These are limited session observations, not user research or evidence of remote repository indexing.

## Exploration protocol
1. Open and activate the installed CodeZero VS Code extension.
2. Open a public repository with multiple modules and a clear README.
3. Ask CodeZero for an architecture overview.
4. Trace one user workflow across at least two modules.
5. Investigate a function, dependency and missing-file query.
6. Repeat selected prompts and compare claims against source.
7. Record friction, latency, clarity, accuracy and recovery behaviour.

## Observation log
| Area | Actual observation | Evidence |
|---|---|---|
| Onboarding | Not evaluated in these activities | Not captured |
| Repository overview | Not evaluated in this activity | Not captured |
| Cross-file tracing | CodeZero traced the create-task flow from React through Express, validation, Mongoose/MongoDB and UI refresh; source claims matched during independent review. | [`../QA_Assessment/evidence/CodeZero-activity-01-add-new-task-trace.png`](../QA_Assessment/evidence/CodeZero-activity-01-add-new-task-trace.png) |
| Response accuracy | No discrepancy found in the claims checked; MongoDB connection setup was additionally confirmed in `server/src/server.js`. | Source verification in the linked reflection record |
| QA suggestion quality | Two identical answers proposed infeasible browser steps for server-side validation; these were checked against native form constraints and reproduced. | [`../QA_Assessment/CODEZERO-001-invalid-ui-test-guidance.md`](../QA_Assessment/CODEZERO-001-invalid-ui-test-guidance.md) |
| Product improvements | CodeZero suggested local-repository detection, citation navigation, and a chat-based test/build action. Existing capability coverage, desirability, and feasibility remain unverified. | [`../QA_Assessment/evidence/CodeZero-activity-03-product-experience.png`](../QA_Assessment/evidence/CodeZero-activity-03-product-experience.png) |
| Error recovery | Not evaluated in these activities | Not captured |

## Initial product hypotheses
Developers working in unfamiliar repositories need trustworthy orientation, traceable answers, clear scope boundaries and fast paths from explanation to action. The opportunities below are hypotheses to test, not validated findings.

## CodeZero usage examples and evidence status

Four genuine CodeZero interactions and reflections are recorded in [`../QA_Assessment/code0-usage-reflection-template.md`](../QA_Assessment/code0-usage-reflection-template.md), including a product-oriented prompt. The improvement list remains hypothesis-led: the single-session review does not satisfy user validation, confirm feature gaps, or complete the CodeZero test suite.
