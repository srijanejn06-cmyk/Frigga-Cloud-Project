# Environment and Setup Report

| Field | Value to record |
|---|---|
| Operating system and version | Microsoft Windows 11 Home Single Language, build 26300 |
| VS Code version | 1.141.0 |
| Code0 extension version | No verified Code0 assistant extension available. Marketplace result `Code0.code0-custom` 0.1.0 describes itself as a custom theme; it was inspected and uninstalled. |
| Node.js / npm versions | Node.js v24.11.0 / npm 11.6.1 (server requires Node.js 20.19+) |
| Browser and version | Microsoft Edge 159.0.4402.55; integrated browser used for app workflows |
| Repository name and URL | CampusTask Frigga Assessment; subsequently published to https://github.com/srijanejn06-cmyk/Frigga-Cloud-Project |
| Repository commit hash | Tests ran before Git initialization against the same working tree, subsequently committed as `90f18b9b6e5bcb5b2e92e3d5f4e4fb08328b5c3e` |
| Test date and timezone | 2026-12-14, IST (UTC+05:30); exact per-operation times were not captured |
| Authentication | No Code0 authentication performed; no credentials recorded |
| Database mode | Local MongoDB Windows service, MongoDB 8.2.1, reachable at 127.0.0.1:27017 |
| Network | Local API/UI checks used loopback; no external database credentials required |

## Setup checklist
- [x] VS Code installed and version recorded
- [ ] Code0 assistant installed and enabled — unavailable; only a custom-theme listing was found
- [ ] Onboarding completed — not attempted
- [ ] Authentication completed — not attempted
- [x] Assessment project opened in VS Code
- [ ] Code0 explored repository structure — not attempted
- [x] Environment versions recorded
- [x] Application screenshots captured and reviewed for sensitive content

## CampusTask setup checklist
- [x] Server and client dependencies installed
- [x] `server/.env` configured for credential-free local MongoDB; ignored by Git
- [x] API started and `/api/health` checked
- [x] Client started at `http://localhost:5173`
- [x] Disposable test data identified and cleaned up
