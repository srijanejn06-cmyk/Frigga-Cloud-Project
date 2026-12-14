# Environment and Setup Report

| Field | Value to record |
|---|---|
| Operating system and version | Microsoft Windows 11 Home Single Language, build 26300 |
| VS Code version | 1.141.0 |
| Authentic CodeZero extension version | [`frigga.code0` / CodeZero AI IDE 2.3.2](https://marketplace.visualstudio.com/items?itemName=frigga.code0) is installed; VS Code CLI inventory and the installed extension manifest were inspected on 2026-12-14. The extension UI has not yet been opened in this session. |
| Node.js / npm versions | Node.js v24.11.0 / npm 11.6.1 (server requires Node.js 20.19+) |
| Browser and version | Microsoft Edge 159.0.4402.55; integrated browser used for app workflows |
| Repository name and URL | CampusTask Frigga Assessment; subsequently published to https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project |
| Repository commit hash | Application checks ran against source commit `2a57422bb5fe70b6431bb7f09f3198456d55bfe4`; this follow-up changes assessment documentation only, not application code. |
| Test date and timezone | 2026-12-14, IST (UTC+05:30); exact per-operation times were not captured |
| Frigga account / CodeZero authentication | Not verified; no sign-in flow was opened and no credentials or verification codes were accessed. |
| Declared CodeZero capabilities | Installed manifest declares Chat, Files, Settings, Session Usage, Graph, Functions, Tasks, Git Tree, repository indexing/sharing, and sign-in/provider commands. These are package declarations, not UI-tested behavior. |
| Database mode | Local MongoDB Windows service, MongoDB 8.2.1, reachable at 127.0.0.1:27017 |
| Network | Local API/UI checks used loopback; no external database credentials required |

## Setup checklist
- [x] VS Code installed and version recorded
- [x] Authentic CodeZero extension installed — `frigga.code0` 2.3.2 confirmed by VS Code CLI
- [ ] CodeZero UI opened and activation verified — pending interactive VS Code access
- [ ] Onboarding completed — not attempted
- [ ] Frigga account authentication and organization connection verified — not attempted
- [ ] Chat provider configured — not attempted; may require OpenRouter sign-in/key or a locally authenticated supported agent CLI
- [x] Assessment project opened in VS Code
- [ ] CodeZero explored repository structure — not attempted
- [x] Environment versions recorded
- [x] Application screenshots captured and reviewed for sensitive content

## CampusTask setup checklist
- [x] Server and client dependencies installed
- [x] `server/.env` configured for credential-free local MongoDB; ignored by Git
- [x] API started and `/api/health` checked
- [x] Client started at `http://localhost:5173`
- [x] Disposable test data identified and cleaned up

## CodeZero access boundary

The extension's installed package metadata and bundled README were inspected locally. This does not establish that the current VS Code window has activated the extension, that the user's Frigga account is connected, or that a chat provider is configured. No CodeZero test case, assistant response, or CodeZero screenshot is claimed as executed.
