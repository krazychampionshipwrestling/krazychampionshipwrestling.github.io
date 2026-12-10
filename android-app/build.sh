#!/usr/bin/env bash
# Build the KCW app APK without Gradle: aapt2 -> javac -> d8 -> zipalign -> apksigner.
# Needs: JDK 17+ and an Android SDK with "platforms;android-35" and "build-tools;35.0.0".
# Usage:
#   ANDROID_HOME=/path/to/android-sdk \
#   KCW_KEYSTORE=/path/to/kcw-release.jks KCW_KEY_ALIAS=kcw \
#   KCW_STORE_PASS_FILE=/path/to/storepass.txt KCW_KEY_PASS_FILE=/path/to/keypass.txt \
#   ./build.sh [output.apk]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
SDK="${ANDROID_HOME:?set ANDROID_HOME}"
BT="$SDK/build-tools/${KCW_BUILD_TOOLS:-35.0.0}"
JAR="$SDK/platforms/${KCW_PLATFORM:-android-35}/android.jar"
SRC="$HERE/app/src/main"
OUT="${1:-$HERE/kcw.apk}"
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
mkdir -p "$WORK/res" "$WORK/gen" "$WORK/classes" "$WORK/dex"

"$BT/aapt2" compile --dir "$SRC/res" -o "$WORK/res/res.zip"
"$BT/aapt2" link -o "$WORK/base.apk" -I "$JAR" --manifest "$SRC/AndroidManifest.xml" \
  --java "$WORK/gen" --min-sdk-version 22 --target-sdk-version 35 "$WORK/res/res.zip"
find "$SRC/java" "$WORK/gen" -name '*.java' > "$WORK/sources.txt"
javac --release 8 -nowarn -Xlint:-options -encoding UTF-8 -cp "$JAR" -d "$WORK/classes" @"$WORK/sources.txt"
"$BT/d8" --release --min-api 22 --lib "$JAR" --output "$WORK/dex" $(find "$WORK/classes" -name '*.class')
cp "$WORK/base.apk" "$WORK/unsigned.apk"
python3 -c 'import sys,zipfile; z=zipfile.ZipFile(sys.argv[1],"a",zipfile.ZIP_DEFLATED); z.write(sys.argv[2],"classes.dex"); z.close()' "$WORK/unsigned.apk" "$WORK/dex/classes.dex"
"$BT/zipalign" -f -p 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"
"$BT/apksigner" sign --ks "${KCW_KEYSTORE:?set KCW_KEYSTORE}" --ks-key-alias "${KCW_KEY_ALIAS:-kcw}" \
  --ks-pass "file:${KCW_STORE_PASS_FILE:?set KCW_STORE_PASS_FILE}" --key-pass "file:${KCW_KEY_PASS_FILE:-$KCW_STORE_PASS_FILE}" \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true \
  --out "$OUT" "$WORK/aligned.apk"
"$BT/apksigner" verify --verbose "$OUT" | head -6
echo "Built $OUT ($(stat -c %s "$OUT") bytes)"
