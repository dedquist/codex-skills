# Mobile release test protocol

Use this for one release candidate at a time. Start with available evidence. Follow the project’s authorized scope for costs, installs, account changes, writes and distribution. When blocked, record the missing proof and continue independent checks.

## Before testing

Separate documented provider checks from your own scenarios. A plan or source review cannot establish that a simulator or store check ran. Capture the actual result for the current build. Predictions do not guarantee approval.

Check for metered simulator time before starting and stop sessions you started. Confirm the loaded revision after reload. Test installs can use preview server code while store builds use published code, even when both share real accounts and data. Verify the actual target before writes.

## Store scanner for supported projects

Check whether the project has a native target and the provider exposes checks for that store. Inspect the latest matching result in the mobile release flow. If available and authorized, run the documented check when evidence is missing or stale. Keep builds, uploads, automatic fixes and submission within their own authorized scope. Never assume a standalone scan command exists.

Record store, timestamp, build and listing revision, the provider’s verdict, issues and a redacted link or capture. Report unavailable or unmatched results as UNKNOWN. For a web-only project, skip store checks unless a store release is planned. A scanner finding is a lead to verify against the candidate and current policy. Track scanner, runtime and console results separately.

## Android emulator and physical device checks

1. For local Android emulation, select the intended virtual device with `adb devices -l`. Target its serial explicitly. Within a bounded wait, verify `adb -s SERIAL shell getprop sys.boot_completed` returns `1`, the package manager responds and the screen accepts input. An attached transport alone is insufficient. For a managed simulator, verify the selected platform, responsive UI and loaded build using its available controls.
2. Confirm the installed package and version code (locally, inspect `adb -s SERIAL shell dumpsys package PACKAGE`). Cold-start the candidate, complete a core action against the intended backend and verify the result after relaunch. Record the device profile, OS/API, build, steps and redacted evidence. A boot or system service failure leaves the app case UNKNOWN. A reproduced candidate crash on a working device is FAIL.
3. Record a separate physical run on each target platform. Match the installed build and distribution channel on the phone, repeat the core action and exercise relevant hardware or OS permissions. Capture model, OS, expected and observed results and a redacted recording, log or tester report. If only simulated evidence exists, leave physical checks UNKNOWN. A physical run can cover the journey when emulation is blocked. Keep the emulator status separate.

### Android Back and system bars

Use this checklist on the installed build. For a hybrid app, match both the native shell and the loaded web client to the candidate. With only a simulated bridge or asset sync, mark system Back UNKNOWN. After a native handler or plugin change, verify the rebuilt shell on the device.

- [ ] Start from the same nested screen for each input. Record the in-app Close control, Back in three-button mode and the Back gesture separately where available. A key event alone leaves gestures unverified.
- [ ] With the [software keyboard](https://developer.android.com/develop/ui/views/touch-and-input/keyboard-input/visibility) open, check that Back dismisses it without also closing the screen or losing a draft.
- [ ] With the keyboard hidden, use a nested flow such as a detail opened from a filtered list. Go back once. Check that only the detail closes, the list keeps its position and pending input, and focus returns to a useful place. Retry while loading and after a simulated error. Check for double navigation or duplicate submissions.
- [ ] At the [launcher root](https://developer.android.com/guide/components/activities/tasks-and-back-stack), check the expected system behavior for that Android version. Backgrounding here can be normal. Backgrounding from a detail that should return to the list is a failure.
- [ ] Check the [system bars](https://developer.android.com/develop/ui/views/layout/edge-to-edge) after launch in light and dark themes, with and without the keyboard. Check icon contrast against the actual background and verify that bottom actions remain visible and tappable.

Record the starting screen, navigation mode, keyboard state and observed destination per attempt. For example, if Close returns to the list but system Back exits the app, record Close PASS and system Back FAIL. An untried gesture stays UNKNOWN.

## Our evidence record

Copy a row per platform, case and evidence source. Record the time, revision, package or bundle ID, version/build, channel, device/OS and backend deployment in the run header. Identify any unknowns. Keep different builds separate.

| Case and steps | Evidence level | Expected | Observed and redacted artifact | Result | Owner and next check |
| --- | --- | --- | --- | --- | --- |
| Example: open checkout on build 42 | Simulator | Total and Pay visible | Recording shows build 41 | UNKNOWN | QA to rerun on 42 |

- **Source/build** covers inspected configuration, compile output or an identified signed artifact. Separate those findings from execution.
- **Browser** covers rendered web behavior. **Simulator** covers the named simulated runtime. Neither proves physical keyboard, hardware or signed installation behavior.
- **Physical install** records device, distribution path and observed build. Identify debug, test APK, TestFlight and Play track separately. Require matching signing and distribution evidence for signed candidate claims. An APK smoke test cannot establish Play bundle delivery.
- **Console** records the actual listing, processed build, track, review or policy result and timestamp. Keep provider predictions separate from store decisions.

Use PASS for observed expected behavior at that level, FAIL for a reproduced mismatch, UNKNOWN for missing, stale or unsafe evidence. Explain exclusions. A lower-level pass leaves required higher-level checks open. Surface failures and unknowns separately in the review packet.

## Our additional release tests

Use isolated fixtures and disposable test identities. If isolation is uncertain, keep checks read-only. Repeat applicable cases on each supported OS and form factor. Identify hardware-dependent features and platform gaps before choosing a simulator.

| Case | Exercise and verify |
| --- | --- |
| Installation and migration | Cold launch a clean install without a dev server. Sign in, complete the core action and relaunch. Upgrade in place from the prior supported version with saved state and a pending edit. Check session, migration and exactly one synced edit. |
| Screen and keyboard | On small phones and supported tablets, use large text, rotate where supported, open the software keyboard in the last field and dismiss it. Confirm focus, errors, safe areas, primary action and back navigation remain usable. |
| Native features | Map each feature to OS, library support, entitlement, permission text and fallback. Trigger first use, deny, grant, limit where offered, revoke in Settings and resume. Check actual feature output, recovery without repeated prompts and behavior when unavailable. Verify hardware on a phone. |
| Network and lifecycle | Launch offline, interrupt a save, background, resume with expired auth and reconnect. Verify honest status, safe retry, session recovery and no lost or duplicate writes. |
| Links and notifications | Open valid, invalid and restricted destinations cold and warm, signed in and out. Check login return, authorization, correct destination once, safe fallback and back navigation. |
| Failure diagnosis | Separate build failure, launch crash, freeze and server error. Capture timestamp, reproduction steps and sanitized build or native logs (provider logs when available). Correlate crash or ANR with build and server events. Recheck recovery and the original path after a fix. |
| Backend compatibility | Run login, read and save with the candidate and oldest supported installed client against the intended server revision in isolation. Compare response shape, persisted state and feature flags. Record rollout order, fallback and any owner decision to retire old clients. |

## Owner and console handoff

Compare the candidate with the listing in each target locale. Open the public privacy and support URLs, check for placeholders, compare real current screenshots and permission explanations with actual flows, and verify reviewer login and account deletion using safe fixtures. Assign unresolved decisions to a named owner.

- **Apple** — match the processed build, App Privacy answers, age rating, review notes and access, pricing and territories against product behavior and owner decisions.
- **Play** — match signed AAB and track, listing assets, Data safety, ads, audience, content rating, app access, pricing and countries. Check current closed-test eligibility, enrollment, duration and production access in Play Console. Record whether the upload key is portable, who controls upload signing and how to recover or reset it before a provider change.

Leave unanswered declarations, rights, prices and distribution decisions open for the owner. Never include secrets in the report. Keep fixes, uploads and publication separate from the audit.
