# Environment and Setup Report

| Field | Value to record |
|---|---|
| Operating system and version | Microsoft Windows 11 Home Single Language, build 26300 |
| VS Code version | 1.141.0 |
| Authentic CodeZero extension version | [`frigga.code0` / CodeZero AI IDE 2.3.2](https://marketplace.visualstudio.com/items?itemName=frigga.code0) is installed and its CodeZero Chat was opened on 2026-12-14. |
| Node.js / npm versions | Node.js v24.11.0 / npm 11.6.1 (server requires Node.js 20.19+) |
| Browser and version | Microsoft Edge 159.0.4402.55; integrated browser used for app workflows |
| Repository name and URL | CampusTask Frigga Assessment; subsequently published to https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project |
| Repository commit hash | Application checks ran against source commit `2a57422bb5fe70b6431bb7f09f3198456d55bfe4`; this follow-up changes assessment documentation only, not application code. |
| Test date and timezone | 2026-12-14, IST (UTC+05:30); the latest access check was at 22:53 IST. Historical per-operation times were not captured. |
| Frigga account / CodeZero authentication | Four genuine CodeZero Chat responses were received earlier on 2026-12-14. The currently shared Frigga setup portal showed a signed-in account and active plan; the VS Code extension chat was not exposed to this session. No credentials, one-time codes, or API keys were recorded. |
| Observed CodeZero behavior | Four genuine read-only interactions were completed. The UI showed `OpenRouter · free`; the Files view showed no team-graph repositories, and chat fell back to the open local workspace. One response-quality failure is documented as CODEZERO-001. The other 25 cases are now Blocked pending interactive extension-chat access and, for remote tests, repository connection. |
| Database mode | Local MongoDB Windows service, MongoDB 8.2.1, reachable at 127.0.0.1:27017 |
| Network | Local API/UI checks used loopback; no external database credentials required |

## Setup checklist
- [x] VS Code installed and version recorded
- [x] Authentic CodeZero extension installed — `frigga.code0` 2.3.2 confirmed by VS Code CLI
- [x] CodeZero UI opened; four interactions received and independently reviewed
- [ ] Onboarding completed — not attempted
- [x] Chat provider path verified by a successful response; no credential value recorded
- [ ] Team organization/repository graph connection verified — no repositories were connected in the CodeZero Files view
- [x] Assessment project opened in VS Code
- [x] Task-creation workflow traced against the open local workspace; indexed-repository behavior remains unverified
- [x] Environment versions recorded
- [x] Application screenshots captured and reviewed for sensitive content

## CampusTask setup checklist
- [x] Server and client dependencies installed
- [x] `server/.env` configured for credential-free local MongoDB; ignored by Git
- [x] API started and `/api/health` checked
- [x] Client started at `http://localhost:5173`
- [x] Disposable test data identified and cleaned up

## CodeZero access boundary

Four genuine CodeZero interactions and three screenshots are recorded in the usage reflection. TC-006, TC-010, TC-012 and TC-014 are Pass; TC-017 is Fail; 25 cases are Blocked because this session cannot operate the extension chat. The team repository graph was empty during the interactions. No credentials or API keys are included in this report.
