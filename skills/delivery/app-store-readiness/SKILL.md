---
name: app-store-readiness
description: "Audit iOS and Android apps for App Store and Google Play submission, investigate rejection messages, and prepare review evidence. Används vid testa mobilbygget inför release, App Review, nekad app, Play Console och lanseringsgranskning."
---

# App Store Readiness

Use before a first submission, app update, new market, significant feature change, or after a rejection. Use `web-to-mobile-app` for architecture and packaging, `mobile-native` for touch behavior, and `launch-checklist` for a general web release.

## Establish the review scope

1. Inventory each **store listing and distributable build**, including embedded web pages, remotely enabled features, SDKs and cross-app journeys. Record revision, build IDs, distribution countries, support levels, account type, intended age range and available console access.
2. Read current [Apple Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [Apple upcoming requirements](https://developer.apple.com/support/upcoming-requirements/) and [Google Play policies](https://play.google.com/about/developer-content-policy/). Check dated and territory-specific requirements again before upload. For a rejection, use the actual message, current policy, exact build, affected territory and review timestamp. Preserve evidence privately and redact credentials and user data.
3. Use [the rejection catalogue](references/rejection-catalogue.md) to cover the policy families below and take its linked technical and policy references into the relevant checks. Report what was verified with the console, source code, installed build or documentation. Source inspection alone does not establish runtime or console readiness.

## Identify the candidate and its store state

Match the signed archive to the store record before diagnosing a rejection or retrying an upload. Follow only the platform and features in scope.

| Store | Evidence to match |
| --- | --- |
| Apple | Compare the bundle ID, marketing version and archived `CFBundleVersion` to the processed build selected on that App Store version. Check the submission ID and included products when applicable. TestFlight acceptance alone establishes beta availability. |
| Google Play | Compare the signed bundle’s package and `versionCode` to the release on the intended track. Read Publishing overview for the change under review, its audience and rollout state. A build profile named “production” can still target internal testers. |

If there is no upload yet, identify the local candidate and record the pending console checks. For an existing submission, report the furthest state confirmed by the store and the time observed. Check the active submission before retrying a failed CI job. A previous attempt may already have reached the store.

## Review the exact candidate

For release testing, use the [mobile release test protocol](references/mobile-release-tests.md) to record PASS, FAIL or UNKNOWN per build, platform and evidence source. It separates documented provider checks from our additional test cases.

Use the [candidate checklist](references/candidate-checklist.md) for the applicable feature areas. For a native shell, also use its installed WebView checks: prove mobile value without the dev server, verify real backend access from the WebView, and confirm redistribution rights. A browser preview or debug build is not signed-store evidence.

## Prepare a review packet

For each platform and store listing deliver:

- Lead with the decision per store (ready to submit, blocked, or missing evidence), the largest blocker and the next check. Include the matched build, observed store state, territories, devices and dated policy sources.
- A finding table with policy reference, severity (**blocks upload**, **blocks submission/review**, **distribution or enforcement risk**, **improvement**, or **unverified**), app path, observed evidence, owner and verification step. Identify which findings require device, service or console access.
- Safe reviewer instructions for login, demo roles, seeded state, restricted regions or hardware, purchases, deletion and reports. Supply rights or regional-program evidence when relevant. Include steps to experience the core value and a short video if the flow benefits from one. The candidate must expose the same disclosed functionality during review and normal use.
- Evidence of clean install, upgrade, auth/deletion, critical purchase paths, push/deep links, permissions and device smoke checks. For web clients, distinguish browser preview, client build, native compile, installed runtime and signed store candidate. Include device/OS/WebView and backend/origin details; list unverified console or device checks with their blocker and owner.

## Handle a rejection

Record whether it is an upload validation failure, review rejection, distribution restriction, removal or suspension. Diagnose and fix the cited issue across the entire affected surface. Check if a metadata-only fix can reuse the same build. Respond through the official channel with the policy, specific fix, build or metadata change and exact reproduction steps. Appeal an evidenced misclassification or request clarification on an ambiguous finding. Read the console's reason and current process before retrying. Do not hide features, rotate identity or repackage to evade enforcement. Submit or publish only within the user's authorized scope.
