# Pocketly for Android

This repository packages [Pocketly](https://19sh0190-ux.github.io/pocketly/), a shopping and budgeting app with 13 tools for comparing prices, evaluating offers, and managing spending, as an Android app with Capacitor. The app is bundled locally; calculations and saved reflections run on-device. The [web app source](https://github.com/19sh0190-ux/pocketly) is maintained separately.

## Platform availability

- **Android:** The Pocketly app is bundled locally in the APK. GitHub Actions builds a debug APK; download it from the workflow run's artifacts. For a signed release APK, follow the release-build instructions below.
- **iOS:** There is no native iOS version or IPA.
- **iPhone and iPad:** Open [Pocketly](https://19sh0190-ux.github.io/pocketly/) in Safari, then use **Share → Add to Home Screen**.

## Requirements

- Node.js 24 or newer and npm.
- Android Studio with an Android SDK installed.
- A JDK supported by the installed Android Gradle Plugin (JDK 21 is recommended).

## Set up the Android project

```sh
npm ci
npm run android:sync
npm run android:open
```

The native `android/` project is included in this repository. `android:sync` builds the web assets and copies them into that project. In Android Studio, select an emulator or connected device and run the app. `npm run android:add` is only needed when generating the Android project from scratch.

After changing the HTML, JavaScript, or styles, use:

```sh
npm run android:sync
```

This compiles Tailwind CSS locally, copies Pocketly into `www/`, and syncs those assets into the Android project. Google Fonts load from their CDN when internet access is available; system fonts are used otherwise.

## Build a debug APK

```sh
npm run build
npx cap sync android
```

On Windows PowerShell:

```powershell
cd android
.\gradlew.bat assembleDebug
```

On macOS or Linux:

```sh
cd android
./gradlew assembleDebug
```

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

## Create a release APK

Release builds use a private signing key configured in the ignored
`android/signing.properties` file. Do not commit or share that file or the
keystore. Keep a secure backup of the keystore and its passwords; future
updates must use the same key.

After configuring signing, run:

```powershell
npm run android:sync
cd android
.\gradlew.bat assembleRelease bundleRelease
```

The APK for direct installation is written to
`android/app/build/outputs/apk/release/app-release.apk`. The Play Store App
Bundle is written to `android/app/build/outputs/bundle/release/app-release.aab`.
For direct sharing, attach the APK (not the App Bundle) to a GitHub Release.

GitHub Actions also builds a debug APK on pushes to `main` and on manual workflow runs. The APK is available from the workflow run's artifacts.

## Web preview

<<<<<<< HEAD
Enable GitHub Pages once in [repository settings](https://github.com/19sh0190-ux/pocketly-android/settings/pages) by choosing **GitHub Actions** as the build and deployment source. The workflow then deploys the built web app from `www/` on pushes to `main` and on manual workflow runs:
=======
Enable GitHub Pages once in [repository settings](https://github.com/19sh0190-ux/pocketly-android/settings/pages) by choosing **GitHub Actions** as the build and deployment source. The workflow then deploys the bundled Pocketly app from `www/` on pushes to `main` and on manual workflow runs:
>>>>>>> 4b34ef0 (Bundle Pocketly web app in Android project)

https://19sh0190-ux.github.io/pocketly-android/

The first deployment may take a few minutes to finish. GitHub requires this one-time setting to be enabled by a repository administrator.

## App data

Saved reflections and report progress use local browser storage on the device. They are not sent to a server and may be removed when the app is uninstalled or its data is cleared. The app provides a **Clear my data** action.

Calculator results are estimates for financial education, not financial advice. Prices and seller terms are entered by the user; the app does not fetch live listings or merchant terms.

## App identity

The Android application ID remains `com.sh0190ux.smartbuyer` so existing installations can be updated. Changing it creates a separate app.
