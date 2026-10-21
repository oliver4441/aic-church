#!/usr/bin/env bash
set -e

echo "==> Preparing build environment..."
if [ -d "src/app/api" ]; then
  mv src/app/api src/api_routes
fi

cleanup() {
  if [ -d "src/api_routes" ]; then
    echo "==> Restoring API routes..."
    mv src/api_routes src/app/api
  fi
}
trap cleanup EXIT

echo "==> Building Next.js static export..."
npx next build --no-lint

echo "==> Syncing web assets with Capacitor Android..."
npx cap sync android

echo "==> Building Android APK with Gradle..."
export ANDROID_HOME=${ANDROID_HOME:-/opt/android-sdk}
cd android
./gradlew assembleDebug
cd ..

echo "==> APK successfully generated at: android/app/build/outputs/apk/debug/app-debug.apk"
