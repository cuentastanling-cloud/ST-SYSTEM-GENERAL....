# ST ARENA Android v0.4.0 — build/test scaffold

This Android wrapper hosts the ST ARENA v0.4 preview locally in a WebView. Local demo data uses browser localStorage.

**Not production:** no real login, sports API, cloud backend, money, betting, secure admin, telemetry or crash reporting. APK is not yet compiled or device-tested.

Build in Android Studio (JDK 17, Android SDK 35, Gradle plugin 8.7.3) or use the included Colab notebook and upload this ZIP.

Build command: `gradle assembleDebug` (debug APK path: `app/build/outputs/apk/debug/app-debug.apk`).
