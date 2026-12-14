# Product Improvement Opportunities

## Evidence boundary

This is a hypothesis-led assessment, not completed user research. The opportunity statements and impact/feasibility ratings below are product hypotheses derived from the Code0 assessment brief and common repository-understanding workflows. No customer interviews, extension usability sessions, or Code0 product observations are represented as completed. Validate the problem frequency, affected personas, and proposed value before committing roadmap dates.

## Opportunity assessment

| ID | Opportunity | Problem solved | Impact | Feasibility | Priority |
|---|---|---|---|---|---|
| PO-01 | Source-linked answers | Developers cannot easily verify an AI explanation against the exact code that supports it. | High | Medium | P0 |
| PO-02 | Interactive architecture map | New contributors struggle to understand modules and their dependencies. | High | High | P0 |
| PO-03 | Workflow / call-chain tracing | Developers need to follow a user action across UI, API, service and data layers. | High | Medium | P0 |
| PO-04 | Repository onboarding brief | New team members repeatedly ask the same setup and architecture questions. | High | Low | P1 |
| PO-05 | Change impact preview | A developer changing a symbol needs to know likely affected files and tests. | High | High | P1 |
| PO-06 | Test discovery assistant | Developers often miss relevant tests when modifying unfamiliar code. | High | Medium | P1 |
| PO-07 | Answer confidence and scope | Users need to know when the model lacks enough repository evidence. | High | Medium | P1 |
| PO-08 | Repository-aware glossary | Domain terms and abbreviations are difficult to learn in large codebases. | Medium | Low | P2 |
| PO-09 | Team-shared codebase Q&A | Teams repeat discoveries and lose context between contributors. | Medium | High | P2 |
| PO-10 | Onboarding progress checklist | New developers need a structured path from repository setup to first contribution. | Medium | Medium | P2 |
| PO-11 | Indexing status and controls | Users need visibility into what is indexed, stale or excluded. | High | Medium | P1 |
| PO-12 | Privacy and exclusion controls | Teams need clear control over files and secrets excluded from AI context. | High | Medium | P1 |

## Assessment synthesis

The three feature proposals develop the highest-value themes into testable concepts:

1. **Evidence-Linked Answers (PO-01, PO-07):** establish a trust and verification baseline.
2. **Interactive Architecture & Dependency Map (PO-02, PO-03):** improve repository orientation and cross-module understanding.
3. **Change Impact & Test Discovery (PO-05, PO-06):** translate dependency understanding into safer engineering actions.

Privacy/exclusion controls (PO-12) and index freshness/visibility (PO-11) are cross-cutting requirements, not optional polish. They should be included in discovery and technical design for any feature using indexed source.

## Validation plan

Before roadmap commitment:

- Interview 5–8 developers who recently joined or changed an unfamiliar repository; ask for recent examples rather than opinions about a proposed feature.
- Observe users completing an architecture and change-impact task in Code0, recording task completion, verification time, confidence, and friction.
- Test whether clickable citations reduce independent verification time without increasing confidence in incorrect claims.
- Assess supported-language coverage, citation freshness, excluded-file behavior, and index cost with engineering.
- Re-score impact and feasibility using the evidence; document which assumptions changed.