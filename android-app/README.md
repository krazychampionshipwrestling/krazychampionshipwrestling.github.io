# KCW app (Android phones/tablets, Amazon Fire TV, Google TV / Android TV)

A small native wrapper around the live official site, https://krazychampionshipwrestling.github.io/.
The app loads the website over the internet, so it **updates itself whenever the site changes**:
no new APK is needed for new episodes, roster members or pages.

- Package: `io.github.krazychampionshipwrestling.kcw` · app name **KCW** · minSdk 22 (Android 5.1) · targetSdk 35
- One universal APK: phone/tablet launcher + TV (`LEANBACK_LAUNCHER`, 320x180 banner, touchscreen not required)
- Full-screen WebView; KCW pages stay in the app, YouTube embeds play in the app (fullscreen supported),
  other links (YouTube channel, socials, shop, email) open in the right app/browser
- Remote support: the site's `js/tv.js` adds D-pad navigation and focus rings when the user agent has `KCWApp/`;
  **Back** closes the video player / menu, then goes back a page, then exits at the first page
- Loading splash and an offline screen with a **Try again** button
- Published at `app/kcw.apk` → https://krazychampionshipwrestling.github.io/app/kcw.apk (download page: `/app/`)

## Rebuild

Needs a JDK (17+) and the Android SDK command-line tools with `platforms;android-35` and `build-tools;35.0.0`.
No Gradle needed:

```bash
export ANDROID_HOME=/path/to/android-sdk
export KCW_KEYSTORE=/path/to/kcw-release.jks KCW_KEY_ALIAS=kcw
export KCW_STORE_PASS_FILE=/path/to/storepass.txt KCW_KEY_PASS_FILE=/path/to/keypass.txt
./build.sh ../app/kcw.apk
```

**Always sign with the same KCW release key** (kept privately, never in this repo). Android refuses to update
an installed app signed with a different key. For a new release, bump `android:versionCode` / `versionName`
in `app/src/main/AndroidManifest.xml` and `BuildConfigLite.VERSION`.

Icons: `res/mipmap-*` (adaptive launcher icon), `res/drawable-xhdpi/banner.png` (TV banner),
website/iPhone icons in `/assets/img/app/`. All made from the HD official KCW logo
(`tools/make-icons.py path/to/kcw-logo-hd-transparent.png OUTDIR`). Never use the old business-card photo of the logo.

### Where the PNGs live

GitHub Pages here gets binary files through the base64 `_payload/` chunks (see `.github/workflows/deploy-pages.yml`),
so the APK and every PNG used by this project (including `app/src/main/res/**.png`) are inside `_payload/assets.tar.b64.au`/`.av`.
v1.0.1 (HD logo icons) and the HD site logo, favicons and og-image are in `_payload/assets.tar.b64.aw`–`.ba`, which unpack last and replace the older copies.
To rebuild from a clean checkout, first unpack them: `cat _payload/assets.tar.b64.* | base64 -d | tar --ignore-zeros -xf -`.
`tools/make-icons.py` regenerates the icons from the official logo.
