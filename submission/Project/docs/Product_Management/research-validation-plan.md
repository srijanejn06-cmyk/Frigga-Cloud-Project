# Product Opportunity Research Validation Plan

## Status and integrity

**Plan only — no participant interviews, usability sessions, surveys, or product feedback have been collected for this assessment.** The 12 opportunity statements and their impact, feasibility, and priority ratings are hypotheses. Do not report the proposed sample, tasks, measures, or decision gates below as completed research or results.

## Research questions

1. Which repository-understanding or change-impact tasks do developers actually perform, and how often?
2. Where do developers lose time or confidence, and what workarounds do they use today?
3. Do the candidate opportunities address distinct needs, or are they already served by CodeZero Graph, Functions, or other existing capabilities?
4. Which needs are important enough to justify a product change, and for which user segments?
5. What privacy, access, freshness, and correctness expectations apply to repository-grounded answers?

## Proposed participants and recruitment

- Recruit 5–8 developers who have recently joined, inherited, or changed an unfamiliar codebase. This is a proposed discovery sample, not a statistically representative survey.
- Include a mix of repository sizes, languages, experience levels, and contributor/maintainer roles where feasible.
- Recruit only with product-team approval and informed consent. Do not collect employer-confidential source code, credentials, personal data beyond what is necessary to coordinate, or sensitive work details.
- Document recruitment method and any selection bias before interpreting findings.

## Proposed session protocol (45–60 minutes)

1. Explain the purpose, voluntary nature, note-taking, privacy boundaries, and permission to stop; obtain consent before recording anything.
2. Ask for a recent concrete example of entering or modifying an unfamiliar codebase. Avoid leading with proposed features.
3. Ask the participant to describe or demonstrate their normal workflow using a safe, approved repository.
4. Observe one relevant task (for example, locating an execution path, finding likely affected code/tests, or verifying an AI-generated explanation). Do not ask them to expose confidential code.
5. Only after observing the current workflow, show one neutral concept prototype at a time. First inspect existing CodeZero Graph/Functions behavior to avoid testing a duplicate capability.
6. Ask what is useful, confusing, missing, or risky; distinguish spontaneous needs from reactions prompted by the prototype.
7. Close by confirming notes at a high level and explaining how anonymized findings may be used.

## Non-leading interview prompts

- “Tell me about the last time you had to understand an unfamiliar repository.”
- “What were you trying to accomplish, and what did you do first?”
- “Where did you have to stop, search, ask someone, or verify your understanding?”
- “How did you decide that an explanation or test recommendation was trustworthy?”
- “What did you do when the repository context or documentation was incomplete?”
- “Which tools or features already help with this? What still requires manual work?”
- “What would make you avoid using an AI feature on this codebase?”
- After observing a workflow: “What, if anything, would you change about the tool you just used?”

## Observation and analysis

For each participant, record only consented, minimally necessary, de-identified notes:

- participant code and broad role/experience band (no name in the analysis dataset);
- task and repository context at a non-sensitive level;
- observed workflow, workarounds, and direct quotes only if separately consented;
- task completion and elapsed time, with start/stop rules defined consistently;
- verification actions, errors, confidence rating before/after, and help required;
- spontaneous needs versus prototype-prompted reactions;
- existing CodeZero capability checked and evidence of overlap/gap;
- researcher uncertainty, contradictory evidence, and limitations.

Use thematic coding with at least two reviewers for high-impact conclusions where practical. Keep raw notes access-controlled and follow the product team's retention policy. Do not infer prevalence from this small qualitative sample.

## Opportunity validation matrix

| Opportunity group | Evidence to seek | Existing capability check | Decision signal |
|---|---|---|---|
| PO-01 / PO-07: evidence, citations, confidence/scope | Verification steps, time, citation relevance, and handling of unsupported answers | Test citation display/navigation and evidence-scope behavior in the current product | Continue only if users need a distinct, unmet verification workflow and evidence is technically reliable |
| PO-02 / PO-03: architecture maps and workflow tracing | How users discover module relationships and trace an action across layers | Exercise current Graph and repository Q&A against known paths | Reframe as a focused enhancement if current Graph already covers the core task |
| PO-05 / PO-06: change impact and test discovery | How affected callers/tests are found and what regressions are missed | Check current Functions/reference features and test-related workflows | Continue only if recommendations add measurable value without implying complete coverage |
| PO-04 / PO-08 / PO-10: onboarding, glossary, progress | Repeated onboarding questions, terminology gaps, time-to-first-task | Review existing docs, context, and navigation features | Prioritize only repeated, high-cost friction rather than one-off preferences |
| PO-09: shared team knowledge | Repeated questions, handoff loss, and permission expectations | Check existing team/index/context-sharing support | Continue only with a clear, permission-safe information-sharing gap |
| PO-11: local vs indexed workspace status | Whether users can tell which repository/context answered a prompt; recovery when absent/stale | Reproduce local fallback and inspect current status affordances | Treat one observed fallback as a discovery trigger, not proof of frequency or impact |
| PO-12: privacy and exclusions | User understanding of indexing, exclusions, and control | Verify existing workspace ignore/exclusion and access controls | Treat as a release constraint; propose new UI only if an observed control gap remains |

## Proposed measures and interpretation

- **Qualitative:** recurring task breakdowns, workarounds, trust boundaries, unmet needs, and differences between roles.
- **Task measures:** completion, time to independently verify, correct evidence/test selection, help required, and recoverability from missing or stale context.
- **Concept response:** usefulness and concerns after a current-workflow observation; report as exploratory feedback, not adoption intent.
- **No numeric success threshold is pre-registered.** Set thresholds with product stakeholders after baselining and before a larger usability evaluation.
- Do not convert a single session or a feature preference into a validated opportunity. Report contradictions and disconfirming evidence alongside supporting evidence.

## Deliverables to complete after research

- Consent-safe session protocol and participant log stored according to team policy.
- De-identified notes with date, method, and researcher.
- Findings grouped into observed needs, supporting/disconfirming evidence, and limitations.
- Re-scored opportunity table with rationale and confidence; update or remove unsupported candidates.
- A decision log for each proposal: continue, revise, defer, or stop.
- Follow-up usability test plan for any concept that passes discovery.

## Results log — intentionally empty

No participants or sessions are recorded in this file. Add an entry only after a genuine, consented session:

| Session code | Date | Method | Consent confirmed | Observed task | Evidence location (access-controlled) | Limitations |
|---|---|---|---|---|---|---|
