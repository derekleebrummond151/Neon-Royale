# NEON ROYALE

Casino platform development.

## Android APK build

GitHub Actions builds the web app, packages it with Capacitor for Android, and uploads a debug APK artifact named `neon-royale-debug-apk` when changes are pushed to `main`.

- Workflow: `.github/workflows/android-apk.yml`
- Build output: `android/app/build/outputs/apk/debug/app-debug.apk`
- Download: open the repository's Actions tab, select the latest successful **Android APK** run, and download the `neon-royale-debug-apk` artifact.

This is a debug/test APK. It does not enable real-money deposits, withdrawals, or wagering; those remain subject to licensed-operator approvals and jurisdictional compliance.
