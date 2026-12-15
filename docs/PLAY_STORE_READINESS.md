# ST ARENA — Play Store readiness plan

**Status:** in development; not approved for production release.

## Product scope and safety
- Android app branded ST ARENA, separate from the ST SYSTEM web portal.
- Demo-only virtual credits. Credits have no cash value and cannot be purchased, redeemed, transferred, or withdrawn.
- No real-money wagering, deposits, withdrawals, or links that facilitate gambling.
- Use original or properly licensed artwork, names, logos, and sports data.
- Explain local data storage and provide a reset option.
- Do not add analytics, advertising SDKs, account collection, or network permissions without documenting purpose, privacy impact, and user-facing disclosure.

## Current repository observations
- The repository contains a legacy root Android wrapper (AndroidManifest.xml, MainActivity.java, settings.gradle) and packaged Android project ZIPs.
- The separate ST-ARENA repository is not currently the source of the complete Android project.
- The existing root manifest does not declare an INTERNET permission and the legacy activity loads a local WebView asset. Do not add network permissions until a real, documented feature requires them.
- A GitHub Actions workflow was added on the copilot/st-arena-hardening branch to extract ST_ARENA_Codemagic_Package_v0.5.zip, run Gradle checks/tests, build a debug APK, and upload it as an artifact. It has not yet produced a verified successful run.
- The ZIP's exact internal project structure, application ID, signing configuration, target SDK, dependency inventory, and test coverage must be inspected before release decisions.

## Required engineering gates
1. Select one canonical Android project directory and make it the source of truth. Avoid maintaining duplicate Android projects in multiple repositories.
2. Inspect the v0.5 archive and record its package/application ID, version name/code, min SDK, target SDK, Gradle wrapper, Android Gradle Plugin, Kotlin/Java targets, dependencies, assets, and license notices.
3. Reproduce builds from a clean environment using JDK 17 and a compatible Android Gradle/SDK toolchain. Fix errors based on actual CI logs, not assumptions.
4. Add automated unit tests for demo-credit accounting, validation, navigation/state, persistence/reset, and malformed or missing local data.
5. Add Android instrumentation/UI smoke tests for launch, primary navigation, rotation/state restoration, back navigation, and offline operation.
6. Verify WebView security: no JavaScript bridge unless strictly necessary; restrict navigation to packaged local content; deny unexpected external URLs; disable cleartext; minimize file access; handle renderer/process failures.
7. Test on physical devices, including a Xiaomi/MIUI device, different screen sizes, low memory, fresh install, upgrade, offline mode, and app restart.
8. Check accessibility, text scaling, contrast, touch targets, crash-free behavior, and performance.
9. Set target SDK to the Google Play required level at submission time. As of the current policy schedule, new apps and updates submitted from 31 August 2026 must target Android 16 / API 36 or higher. Recheck policy immediately before upload.
10. Prepare a signed Android App Bundle (AAB), protect upload keys and passwords outside Git, and verify versioning and signing.
11. Complete Play Console declarations accurately: app access, ads, data safety, privacy policy, content rating, target audience, app category, store listing, screenshots, icon, and support contact. Declare only data/features actually present.
12. Run internal testing first, then closed testing and address all feedback before requesting production access.

## Google Play account and testing
- Developer account registration currently has a one-time US$25 fee. Verify payment method acceptance and identity requirements in Play Console before registering.
- New personal developer accounts created after 13 November 2023 must complete a closed test with at least 12 testers opted in continuously for 14 days before applying for production access.
- Personal account owners must also complete the required Android device verification in the Play Console mobile app.
- Do not recruit or report testers until a real build is ready and the test is available in Play Console.

## Release rule
Do not label ST ARENA Play Store ready until the clean CI build, tests, signed AAB, device checks, policy declarations, and Play Console testing requirements have all been verified. Never commit signing keys, passwords, service-account JSON, or private credentials.