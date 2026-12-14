# Confirmed Bug and Retest Record

These are real defects observed during the 2026-12-14 application session. Both were fixed before final verification; they are not open defects. No Code0 defect is asserted.

## BUG-001 — React application crashed at first render

- **Type:** Confirmed application defect (fixed)
- **Severity / priority:** High / P1
- **Environment:** Windows 11 build 26300, Node.js 24.11.0, Vite 6.4.6, React 18.3.1, Edge 159.0.4402.55
- **Preconditions:** Start the client using the project package and open the Vite URL.
- **Steps to reproduce:**
  1. Run `npm run dev` in `client`.
  2. Open the Vite URL.
  3. Observe the browser console and rendered page.
- **Expected:** React mounts the app and renders the task board.
- **Actual:** The page raised `ReferenceError: React is not defined` in `App.jsx` and the app did not render. The production bundle succeeding did not detect the dev-runtime failure.
- **Impact:** Users could not use the core application.
- **Root cause / fix:** JSX transform was not configured in Vite. Added `client/vite.config.js` with `@vitejs/plugin-react`.
- **Evidence:** Actual browser `pageError` captured during the first launch in the 2026-12-14 verification session. A failure-state screenshot was not captured at the time; do not treat the later healthy UI screenshot as evidence of the original failure.
- **Retest:** **Pass.** Restarted Vite with plugin configuration; the browser rendered the empty task board and completed create/edit/delete workflows. See TC-APP-17, TC-APP-18, and regression case TC-APP-32; healthy-state evidence is `evidence/TC-APP-17-task-board-empty.png`.

## BUG-002 — Task dialog did not establish keyboard focus

- **Type:** Confirmed accessibility defect (fixed)
- **Severity / priority:** Medium / P1
- **Environment:** Windows 11 build 26300, integrated browser, Vite client
- **Preconditions:** Open the task modal using the Add new task control and navigate by keyboard.
- **Steps to reproduce:**
  1. Load the app.
  2. Activate Add new task.
  3. Inspect the active element and navigate using Tab / Shift+Tab.
- **Expected:** The dialog is announced as modal, focus starts on the title input and remains within the dialog until it is closed.
- **Actual:** Initial keyboard inspection found focus was not established inside the dialog (`keyboardReachedModal: false`), so keyboard-only entry was not reliably placed in the form.
- **Impact:** Keyboard-only users could have difficulty completing or dismissing the core create/edit workflow.
- **Root cause / fix:** The modal lacked dialog semantics, initial focus, focus containment, and an Escape action. Added accessible dialog attributes, title autofocus, tab-boundary focus handling, and Escape-to-close behavior.
- **Evidence:** Actual browser focus inspection during the 2026-12-14 session (`keyboardReachedModal: false` before the fix). No failure-state screenshot was captured; see TC-APP-23 retest evidence in the execution log.
- **Retest:** **Pass.** After the fix, title received initial focus, Tab moved to subject, Shift+Tab returned to title, and Escape closed the dialog. See TC-APP-23 and TC-APP-33.

## Defect disposition

No unresolved CampusTask defect was reproduced in the recorded checks. A separate duplicate API start was rejected by the OS with `EADDRINUSE`; this was a test-process collision, not recorded as an application defect. A separate CodeZero response-quality defect, CODEZERO-001, was reproduced during QA test discovery and is documented in [`CODEZERO-001-invalid-ui-test-guidance.md`](./CODEZERO-001-invalid-ui-test-guidance.md); it is not a CampusTask defect. Twenty-five CodeZero cases remain Not Run.
