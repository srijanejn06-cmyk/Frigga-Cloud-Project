# Product Requirements Document: Evidence-Linked Answers

- **Product:** Code0
- **Feature:** Evidence-Linked Answers
- **Document status:** Proposal for validation
- **Owner:** Product Management candidate
- **Version:** 1.0

## 1. Problem statement
Developers using AI to understand unfamiliar code need to verify explanations quickly. Answers without precise source evidence create extra investigation work and can lead users to trust unsupported statements.

## 2. Objective and non-goals
### Objectives
- Attach relevant file and line references to repository-grounded claims.
- Separate directly observed facts from model inference.
- Communicate when evidence is unavailable or stale.
- Reduce time required to verify a codebase answer.

### Non-goals
- Guarantee that every generated explanation is correct.
- Replace code review, tests or developer judgement.
- Automatically modify source code.

## 3. Target personas
1. **New contributor:** Needs to understand architecture and find the right files.
2. **Maintainer:** Needs to validate explanations before acting on them.
3. **AI coding agent:** Needs attributable context to reduce unsupported assumptions.

## 4. User stories
- As a new contributor, I want an answer to link to the exact source so I can learn the code quickly.
- As a maintainer, I want claims and evidence separated so I can review reliability.
- As an AI agent, I want stable file references so I can use repository context responsibly.
- As a user, I want to know when evidence is missing or stale so I do not mistake an inference for a fact.

## 5. Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Display file path and line range for supported source-backed claims | Must |
| FR-02 | Clicking a citation opens the file at the referenced location | Must |
| FR-03 | Mark unsupported or inferred statements explicitly | Must |
| FR-04 | Detect stale citations after file changes and refresh or warn | Must |
| FR-05 | Allow users to report an incorrect or irrelevant citation | Should |
| FR-06 | Support multiple citations for claims spanning files | Should |
| FR-07 | Preserve citations in follow-up conversation context | Could |

## 6. Non-functional requirements
- Citation navigation should feel immediate for indexed files.
- No source content should be exposed outside the user's configured workspace permissions.
- The UI must remain usable with long answers and many citations.
- Accessibility: keyboard navigation, visible focus, meaningful labels and sufficient contrast.
- Reliability: missing files or stale line mappings must produce a clear fallback, not a broken link.

## 7. User journey
1. Developer opens a repository in VS Code.
2. Developer asks: “Where is the task status updated?”
3. Code0 searches relevant source files.
4. Code0 responds with a concise explanation and citations.
5. Developer clicks a citation and inspects the source.
6. If the file changed, Code0 warns and offers to refresh the evidence.

The corresponding proposed flow is also available as a Mermaid diagram in [`user-flow.mmd`](./user-flow.mmd).

## 8. Text wireframe
```text
┌─────────────────────────────────────────────────────────────┐
│ Code0  |  Ask about this repository                          │
├─────────────────────────────────────────────────────────────┤
│ Where is the task status updated?                             │
│                                                             │
│ The status is updated by the task update handler.             │
│                                                             │
│ Evidence                                                     │
│ [src/routes/tasks.js · lines 42–58]  Open source              │
│ [src/models/Task.js · lines 4–12]    Open source              │
│                                                             │
│ Inference: The UI may call this endpoint from the task card.  │
│ This relationship was not confirmed in the cited files.      │
├─────────────────────────────────────────────────────────────┤
│ Ask a follow-up…                                      Send   │
└─────────────────────────────────────────────────────────────┘
```

## 9. Acceptance criteria
- Given a claim supported by an indexed file, when Code0 displays the answer, then at least one relevant citation is shown.
- Given a citation, when the user activates it, then VS Code opens the correct file and line.
- Given an unsupported claim, when the answer is generated, then the UI labels it as inference or states that evidence was not found.
- Given a file changed after indexing, when the citation is opened, then Code0 warns about stale evidence or refreshes the location.
- Given a deleted or inaccessible file, when a citation is activated, then Code0 shows a recoverable message.

## 10. Success metrics
- Median time to independently verify a source-grounded answer.
- Percentage of repository-grounded answers with relevant citations.
- Citation click-through rate.
- User-reported citation relevance.
- Rate of stale or broken citations.
- User trust rating in a controlled usability study.

## 11. Milestones
| Milestone | Scope | Exit criteria |
|---|---|---|
| M1 — Discovery | Interview developers; audit indexing and editor navigation capability | Validated problem and technical feasibility |
| M2 — Prototype | Citation panel and clickable file/line links | Usability feedback from 5–8 developers |
| M3 — MVP | Citations for supported languages and stale-state warning | Acceptance criteria pass in test environment |
| M4 — Pilot | Instrumentation and feedback flow | Pilot metrics reviewed |
| M5 — Iteration | Improve relevance, performance and language coverage | Prioritised follow-up backlog |

## 12. Risks and mitigations
- **Wrong citation:** Validate evidence-to-claim relevance and support user reporting.
- **Stale line numbers:** Tie references to file revision/hash and refresh after edits.
- **Large repositories:** Use incremental indexing and bounded context retrieval.
- **Privacy concerns:** Respect workspace exclusions and existing access permissions.
- **False confidence:** Clearly distinguish evidence, inference and unknowns.

## 13. Dependencies
Repository indexing, language parsers, VS Code navigation APIs, file revision tracking, workspace permission controls and product analytics.

## 14. MVP scope and assumptions

### In scope
- Repository-grounded answers for languages already supported by Code0's index.
- File path and line-range citations that open in VS Code.
- Explicit labels for evidence-backed statements, inference, and missing evidence.
- Stale/deleted/inaccessible evidence handling.
- Workspace exclusion and permission behavior inherited from the existing indexing system.

### Out of scope for the first release
- Guaranteed correctness of generated explanations.
- Citations for languages or generated content not represented in the index.
- Automatic code edits, code review approval, or replacement of tests.
- Team-wide analytics that expose source content or individual developer questions.

### Assumptions to validate
- The current index can retain a stable file revision or content hash for citations.
- Code0 can navigate to a file and line using supported VS Code APIs.
- Users prefer a small number of claim-relevant citations over citations on every sentence.
- Existing workspace exclusion and permission controls can be reused without weakening them.

## Assessment evidence and validation boundary

One CodeZero session in VS Code produced a source-cited cross-file answer while its Files view showed no repositories connected to the team graph; chat reported using the open local workspace. This is a single observed interaction, not proof of common user pain, a measured verification-time problem, or a gap in existing repository-indexing features. A separate QA-discovery prompt also produced UI test steps inconsistent with the source form constraints, recorded as CODEZERO-001. These observations motivate validation of citation traceability, workspace-scope clarity, and evidence-aware responses, but do not validate this PRD's target users or proposed solution. Validate existing capabilities and user need before roadmap commitment.

## 15. Measurement plan

Establish a baseline during discovery before setting numeric launch targets. The following are proposed metric definitions, not measured results:

| Metric | Definition | Instrument / method | Guardrail |
|---|---|---|---|
| Verification time | Time from answer display to user confirming or rejecting the cited claim | Moderated task study; compare with uncited-answer baseline | Do not trade lower time for more incorrect claim acceptance |
| Citation coverage | Eligible repository-grounded claims with at least one relevant citation divided by eligible claims sampled | Human-reviewed answer sample | Report sample size and supported-language scope |
| Citation relevance | Citations judged to support the attached claim divided by citations reviewed | Blinded reviewer rubric | Track irrelevant and misleading citations separately |
| Navigation success | Citation activations that open the intended file and location divided by activations | Privacy-safe aggregate event | Do not collect source text or question content |
| Stale evidence rate | Citations with outdated or unavailable source state divided by citations activated | Revision/hash checks plus sampled review | Surface a warning rather than silently presenting stale context |
| User confidence calibration | Alignment between user confidence and independently scored answer correctness | Controlled usability study | Confidence must not rise when answer correctness does not |

## 16. Experiment and release plan

1. **Discovery:** Interview developers and record a baseline verification task; validate the pain and current fallback behavior.
2. **Prototype:** Test citation placement, evidence/inference labels, and missing-evidence copy with 5–8 representative users. This is a proposed sample, not a completed study.
3. **Technical spike:** Verify navigation, revision detection, exclusion handling, and unsupported-language behavior.
4. **Internal pilot:** Use a bounded set of supported repositories; have reviewers score answer-to-citation relevance before expanding access.
5. **Release decision:** Proceed only when the acceptance criteria pass, no unresolved high-severity privacy/access issue remains, and the measured pilot meets targets set from the discovery baseline.

## 17. Open questions and decisions

- What is the smallest evidence unit that is useful: a symbol, line range, or both?
- How should citations represent generated, deleted, unsaved, or virtual files?
- Which existing Code0 languages have sufficient indexing accuracy for an initial launch?
- Which privacy-safe telemetry is approved, and what retention period applies?
- What baseline and minimum meaningful improvement should define success for verification time and citation relevance?

Product and engineering should resolve these during discovery; do not treat the example wireframe or proposed metrics as a shipped design or validated result.
