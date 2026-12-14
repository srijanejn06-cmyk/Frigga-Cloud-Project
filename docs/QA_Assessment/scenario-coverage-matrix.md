# Scenario Coverage Matrix

| Area | Test cases | Coverage intent |
|---|---|---|
| Installation & configuration | TC-001–006, TC-028–029 | Install, activate, authenticate, open workspace, lifecycle |
| Core repository understanding | TC-007–008 | Structure and folder interpretation |
| File & function investigation | TC-009–011, TC-017–018 | Source-grounded explanation and missing-file handling |
| Cross-file & dependency analysis | TC-012–013 | Imports, calls, packages and dependencies |
| Repeatability & context | TC-014–016 | Consistency, follow-ups, false assumptions |
| Usability & edge cases | TC-019–021, TC-024 | Query handling, empty workspace, unsupported files, readability |
| Reliability & recovery | TC-022–023, TC-025, TC-028–029 | Network, workspace switching and lifecycle |
| Permissions & evidence | TC-026–027, TC-030 | Unsaved state, access boundaries and independent verification |

All 33 CampusTask cases in `application-test-cases.csv` passed during local API/browser execution on 2026-12-14 (IST); see `execution-log.csv` for observed results. CodeZero cases: TC-006, TC-010, TC-012 and TC-014 Pass; TC-017 Fail; 25 Blocked because the extension chat is not exposed to the current session. The authentic CodeZero responses used the local workspace; team-graph indexing and the remaining scenarios are unverified.
