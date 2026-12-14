# Three Feature Proposals

## Evidence status

These are complete proposal drafts, not validated product findings. One read-only CodeZero workflow was explored, but it does not validate these proposals. In particular, installed package metadata already declares Graph and Functions features; proposals 2 and 3 must be checked for duplication and reframed as improvements/extensions if those existing workflows already solve the stated need.

## Proposal 1 — Evidence-Linked Answers

### Problem statement
Developers may receive plausible explanations but spend additional time locating the exact source lines that support each claim. Without evidence, trust and debugging efficiency decrease.

### Target users
Developers joining unfamiliar repositories, maintainers reviewing complex modules, and AI coding agents that need reliable context.

### Proposed solution
For repository-grounded answers, show clickable file references and line ranges beside key claims. Distinguish direct source evidence from inference. If no supporting source is found, state that clearly.

### User workflow
1. User asks a codebase question.
2. Code0 searches the indexed workspace.
3. Answer is generated with source references.
4. User opens a cited file and verifies the claim.
5. User can flag a stale or incorrect citation.

### Expected benefits
- Faster independent verification.
- Greater trust and fewer unsupported claims.
- Easier debugging and code review.

### Technical considerations and dependencies
Requires symbol-aware indexing, stable file/line mapping, handling of unsaved changes, repository revision awareness, and privacy-safe telemetry. Line references must be refreshed when files change.

### MVP, success measures, and risks

- **MVP:** Claim-relevant clickable file/line citations, explicit evidence versus inference labels, and clear missing/stale-source handling for supported languages.
- **Proposed success measures:** Citation relevance, citation navigation success, independent verification time, stale/broken citation rate, and confidence calibration. Establish baselines before setting numeric targets.
- **Key risks:** Misleading citations can create false confidence; source excerpts and telemetry must respect workspace privacy and exclusions.
- **Validation gate:** Confirm CodeZero does not already provide equivalent citations; test with repository questions and independent source review.

## Proposal 2 — Interactive Architecture & Dependency Map

### Problem statement
A textual summary often does not show how modules connect. Developers must manually navigate multiple files to understand the system.

### Target users
New contributors, technical leads, maintainers and developers working in monorepos.

### Proposed solution
Generate a navigable graph of folders, modules, imports, API routes and key symbols. Allow filtering by language, folder or selected entry point.

### User workflow
1. User requests an architecture map.
2. Code0 identifies modules and supported relationships.
3. User selects a node to see purpose and connected files.
4. User follows a path to inspect relevant source.

### Expected benefits
- Shorter onboarding time.
- Faster dependency discovery.
- Better understanding of cross-module impact.

### Technical considerations and dependencies
Requires language-aware parsing, graph storage, incremental updates, cycle handling and graceful fallback for dynamic imports or unsupported languages. Avoid presenting inferred edges as certain.

### MVP, success measures, and risks

- **MVP:** Improve filtering, entry-point navigation, and evidence labels in the existing CodeZero Graph if hands-on testing shows those gaps; do not duplicate current Graph functionality.
- **Proposed success measures:** Time to answer a defined architecture-navigation task, correct relationship identification, and user-rated usefulness of graph paths.
- **Key risks:** Incomplete static analysis can imply false relationships; large graphs can overwhelm users and degrade performance.
- **Validation gate:** Inspect existing Graph behavior first, then test a representative repository with known imports and dynamic edges.

## Proposal 3 — Change Impact & Test Discovery

### Problem statement
When modifying unfamiliar code, developers may not know which callers, dependent modules or tests should be checked.

### Target users
Feature developers, bug-fix contributors and reviewers.

### Proposed solution
Given a selected file, function or proposed diff, identify likely callers, dependent modules, related tests and recommended regression checks. Label results by evidence strength.

### User workflow
1. User selects a symbol or diff.
2. Code0 traces references and dependency relationships.
3. Code0 lists potentially affected modules and tests.
4. User reviews the list and runs chosen tests.

### Expected benefits
- Fewer missed regression checks.
- More focused testing.
- Better confidence before committing changes.

### Technical considerations and dependencies
Needs reliable reference indexing, test-framework detection, diff parsing and language support. Recommendations must not imply that every listed test is exhaustive.

### MVP, success measures, and risks

- **MVP:** For a selected symbol or diff, show evidence-backed callers and likely related tests with confidence labels; retain the developer's choice about what to run.
- **Proposed success measures:** Relevant tests surfaced, missed regression paths found during review, false-positive recommendation rate, and time to assemble a regression set.
- **Key risks:** Incomplete reference indexes can omit callers or tests; overconfident recommendations may create a false sense of coverage.
- **Validation gate:** Compare suggestions with manually verified call graphs and test mappings, and first establish whether the current Functions/Tasks tools already support this workflow.
