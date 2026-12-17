# Device and Backend Verification

## Preflight tools, devices and backend

Before native setup, check the actual host and each target: macOS/Xcode and required iOS SDK, full JDK/Gradle/Android SDK, signing access, CI, and a physical device or emulator. For emulators, verify hardware acceleration such as KVM; an emulator binary alone does not establish a usable test device. Plan a physical device or accelerated runner when unavailable, and record the affected target as blocked. If the OS or `system_server` fails before the app launches, capture it as an environment blocker, not an app pass.

Confirm the HTTPS test backend, deployed route/version and owner before choosing its app URL. Check CORS from the app's actual WebView origin against the built server; a Vite preview or browser fixture can hide a missing route or preflight handled by another layer. See [host preflight and staged evidence](architecture-and-release.md#preflight-the-host-and-separate-evidence-stages).

Set up the test environment before relying on device verification. Prefer an isolated, HTTPS staging backend and a separate app build configuration for shared iOS/Android testing. Keep a local backend for fast development, using a local Supabase project or synthetic fixtures with migrations and seed data; never point test setup at production credentials or data. Follow [the iOS and Android test environment setup](architecture-and-release.md#set-up-an-isolated-ios-and-android-test-environment), including the host-to-device network route and per-platform prerequisites.

When the user asks what they need to do, give a concrete setup checklist: staging URL, isolated database and synthetic fixture, server-side environment variables, and available Mac/iOS and Android device/tooling. Distinguish the app server's internal listening port from its public HTTPS URL. If the selected workspace has no HTTP ingress, say that a local port alone will not make the app reachable; ask for the HTTPS staging URL or identify the hosting action required. Never ask the user to send service-role or signing keys in chat.

## Prove the route on one journey

For a plan, name one journey, the devices and a pass condition. For a Capacitor implementation, use the existing product repo by default. Keep the web app, its mobile client entry and the iOS/Android projects together so one change can update a shared screen. Keep signing and releases independent per app. Consider a separate repo when ownership or access actually requires it.

Build and sync the client, compile native artifacts, and install and launch them on each target platform. These are separate evidence stages: `cap sync`, a debug APK, a browser session or a mock backend does not prove the installed flow. Cold-start with the development server stopped; complete the journey against the intended HTTPS backend; test external links leave the bridged WebView; and upgrade over a prior build when one exists. Record the device, OS/WebView version, backend environment and result for each stage. If a target cannot be installed, label it unverified and keep the blocker visible. Use the [Capacitor build steps and failure checks](architecture-and-release.md#capacitor-for-ios-and-android) when assets, routes or plugins differ after installation.
