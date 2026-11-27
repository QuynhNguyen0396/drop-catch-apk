# Drop Catch – APK (same game, same art)

This wraps the exact web game (all art, backgrounds, effects, popups, audio) into an Android app with Capacitor. Nothing is re-drawn, so it looks like the web version.

## Easiest: build the APK online (no Android Studio)
1. Create a new GitHub repo (e.g. drop-catch-apk) and upload ALL files of this folder, including the hidden `.github` folder.
2. Open the repo → Actions tab → "Build APK" runs automatically (or press Run workflow).
3. When it is green (about 5 min), open the run → Artifacts → download `drop-catch-apk` → unzip → `app-debug.apk`.
4. Copy it to your phone, allow "install unknown apps", install.

## Or build on your computer
Needs Node 18+, JDK 17, Android Studio (SDK).
```
npm install
npm run android
cd android && ./gradlew assembleDebug      (Windows: gradlew.bat assembleDebug)
```
APK: android/app/build/outputs/apk/debug/app-debug.apk

## Notes
- The game needs internet only to load the Baloo 2 font from Google Fonts; offline it falls back to a rounded system font. To make it fully offline, put Baloo2.ttf in www/ and add an @font-face in www/index.html.
- Progress is saved on the phone (localStorage).
- The letter voice uses the phone's text-to-speech (Android must have Speech Services installed).
- "Free try" is a demo ad. For a real rewarded ad, add an AdMob plugin.
- Debug APK is for testing. For Google Play you need a signed release (.aab).
