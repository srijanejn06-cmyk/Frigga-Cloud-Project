# Product Improvement Opportunities

## Evidence boundary

This is a hypothesis-led assessment, not completed user research. The opportunity statements and impact/feasibility ratings below are product hypotheses derived from the CodeZero brief and common repository-understanding workflows. No customer interviews or extension usability sessions are represented as completed. Package metadata declares existing Graph and Functions capabilities, so several ideas may overlap features already present; validate actual workflows, problem frequency, affected personas, and incremental value before committing roadmap dates.

## Opportunity assessment

| ID | Opportunity | Type hypothesis | Problem solved | Impact | Feasibility | Priority |
|---|---|---|---|---|---|---|
| PO-01 | Source-linked answers | Feature request | Developers cannot easily verify an AI explanation against the exact code that supports it. | High | Medium | P0 |
| PO-02 | Interactive architecture map | Feature request | New contributors struggle to understand modules and their dependencies. | High | High | P0 |
| PO-03 | Workflow / call-chain tracing | Feature request | Developers need to follow a user action across UI, API, service and data layers. | High | Medium | P0 |
| PO-04 | Repository onboarding brief | Feature request | New team members repeatedly ask the same setup and architecture questions. | High | Low | P1 |
| PO-05 | Change impact preview | Feature request | A developer changing a symbol needs to know likely affected files and tests. | High | High | P1 |
| PO-06 | Test discovery assistant | Feature request | Developers often miss relevant tests when modifying unfamiliar code. | High | Medium | P1 |
| PO-07 | Answer confidence and scope | Usability improvement | Users need to know when the model lacks enough repository evidence. | High | Medium | P1 |
| PO-08 | Repository-aware glossary | Feature request | Domain terms and abbreviations are difficult to learn in large codebases. | Medium | Low | P2 |
| PO-09 | Team-shared codebase Q&A | Feature request | Teams repeat discoveries and lose context between contributors. | Medium | High | P2 |
| PO-10 | Onboarding progress checklist | Usability improvement | New developers need a structured path from repository setup to first contribution. | Medium | Medium | P2 |
| PO-11 | Local vs. indexed workspace scope and status | Usability improvement | A user needs a clear, persistent indication of whether chat is using an indexed team repository or falling back to the open local workspace. | High | Medium | P1 |
| PO-12 | Privacy and exclusion controls | Usability improvement | Teams need clear control over files and secrets excluded from AI context. | High | Medium | P1 |

## Assessment synthesis

The three feature proposals develop the highest-value themes into testable concepts:

1. **Evidence-Linked Answers (PO-01, PO-07):** establish a trust and verification baseline.
2. **Interactive Architecture & Dependency Map (PO-02, PO-03):** improve repository orientation and cross-module understanding.
3. **Change Impact & Test Discovery (PO-05, PO-06):** translate dependency understanding into safer engineering actions.

Privacy/exclusion controls (PO-12) and index freshness/visibility (PO-11) are cross-cutting requirements, not optional polish. They should be included in discovery and technical design for any feature using indexed source.

The type, impact, feasibility, and priority labels are hypotheses, not findings from user research. In one observed session, CodeZero's Files view showed no team-graph repositories and chat explicitly fell back to the local workspace; this supports PO-11 as an observed opportunity to validate, not proof of frequency or impact. Other candidates remain hypotheses. The requirement for 10 **genuine, product-validated** opportunities remains incomplete pending broader product exploration and user evidence.

## Validation plan

The detailed prospective protocol, consent/privacy safeguards, non-leading prompts, evidence fields, opportunity-specific checks, and empty results log are in [`research-validation-plan.md`](./research-validation-plan.md). No participants have been interviewed and no product feedback has been collected. Before roadmap commitment:

- Interview 5–8 developers who recently joined or changed an unfamiliar repository; ask for recent examples rather than opinions about a proposed feature.
- Observe users completing an architecture and change-impact task in Code0, recording task completion, verification time, confidence, and friction.
- Test whether clickable citations reduce independent verification time without increasing confidence in incorrect claims.
- Assess supported-language coverage, citation freshness, excluded-file behavior, and index cost with engineering.
- Re-score impact and feasibility using the evidence; document which assumptions changed.