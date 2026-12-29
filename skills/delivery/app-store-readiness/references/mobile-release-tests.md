# Mobile release test protocol

Use this for one release candidate at a time. Start with available evidence. Follow the project’s authorized scope for costs, installs, account changes, writes and distribution. When blocked, record the missing proof and continue independent checks.

## Before testing

Separate documented provider checks from your own scenarios. A plan or source review cannot establish that a simulator or store check ran. Capture the actual result for the current build. Predictions do not guarantee approval.

Check for metered simulator time before starting and stop sessions you started. Confirm the loaded revision after reload. Test installs can use preview server code while store builds use published code, even when both share real accounts and data. Verify the actual target before writes.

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
