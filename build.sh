#!/bin/bash
# build.sh — собирает «B1 Trainer.app» из одного Swift-файла.
# Нужны только Command Line Tools (swiftc, sips, iconutil, codesign).
set -e
cd "$(dirname "$0")"
ROOT="$(pwd)"
APPNAME="B1 Trainer"
BINNAME="B1Trainer"
BUILD="$ROOT/build"
APP="$BUILD/$APPNAME.app"
BIN="$APP/Contents/MacOS/$BINNAME"

rm -rf "$BUILD"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"

echo "→ компилирую Swift…"
swiftc -O -swift-version 5 -parse-as-library app/main.swift -o "$BIN" \
  -framework SwiftUI -framework WebKit -framework AppKit

echo "→ иконка…"
swiftc -O app/icon.swift -o "$BUILD/iconmaker" >/dev/null 2>&1
"$BUILD/iconmaker" "$BUILD/icon1024.png" >/dev/null
ICONSET="$BUILD/AppIcon.iconset"
mkdir -p "$ICONSET"
for s in 16 32 64 128 256 512; do
  sips -z $s $s "$BUILD/icon1024.png" --out "$ICONSET/icon_${s}x${s}.png" >/dev/null 2>&1
  d=$((s*2))
  sips -z $d $d "$BUILD/icon1024.png" --out "$ICONSET/icon_${s}x${s}@2x.png" >/dev/null 2>&1
done
iconutil -c icns "$ICONSET" -o "$APP/Contents/Resources/AppIcon.icns" 2>/dev/null || true

echo "→ контент…"
cp -R web "$APP/Contents/Resources/web"

cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleName</key><string>$APPNAME</string>
  <key>CFBundleDisplayName</key><string>$APPNAME</string>
  <key>CFBundleIdentifier</key><string>local.b1trainer.app</string>
  <key>CFBundleVersion</key><string>1.0</string>
  <key>CFBundleShortVersionString</key><string>1.0</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleExecutable</key><string>$BINNAME</string>
  <key>CFBundleIconFile</key><string>AppIcon</string>
  <key>LSMinimumSystemVersion</key><string>14.0</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>NSHumanReadableCopyright</key><string>B1 Grammar Trainer</string>
</dict></plist>
PLIST

echo "→ самопроверка (страница, интерактив, запись прогресса)…"
B1_PROGRESS="$BUILD/selftest-progress.json" "$BIN" --selftest

echo "→ подпись (ad-hoc)…"
codesign --force --deep --sign - "$APP" 2>/dev/null || true

mkdir -p "$HOME/Applications"
rm -rf "$HOME/Applications/$APPNAME.app"
cp -R "$APP" "$HOME/Applications/"
xattr -dr com.apple.quarantine "$HOME/Applications/$APPNAME.app" 2>/dev/null || true

echo "✓ готово: $HOME/Applications/$APPNAME.app"
