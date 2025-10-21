# QRMaster Android APK Build Instructions

This directory contains the Android project that wraps the QRMaster PWA into a native Android app using WebView.

## Features
- ✅ Native Android app wrapper for QRMaster PWA
- ✅ Camera permissions for QR scanning
- ✅ Offline PWA functionality
- ✅ Modern Material Design UI
- ✅ Handles external links and app schemes (tel:, mailto:)

## Prerequisites
1. **Android Studio** (or Android SDK command-line tools)
2. **Android SDK** with API level 24+ (Android 7.0)
3. **Gradle** (included via Gradle Wrapper)

## Building the APK

### Option 1: Using Android Studio (Recommended)
1. Open Android Studio
2. Select "Open an existing Android Studio project"
3. Navigate to the `android-app` folder
4. Wait for Gradle sync to complete
5. Go to Build → Build Bundle(s)/APK(s) → Build APK(s)
6. Find the APK in `android-app/app/build/outputs/apk/debug/`

### Option 2: Using Command Line
1. Open Command Prompt/PowerShell in the `android-app` directory
2. Run: `.\gradlew assembleDebug`
3. APK will be created at: `app/build/outputs/apk/debug/app-debug.apk`

### Option 3: Using the Build Script
1. Run `build-apk.bat` from the project root directory
2. The script will build both debug and release APKs (if configured)

## Installing the APK
1. Connect Android device or start emulator
2. Transfer the APK file to your device
3. Enable "Install from unknown sources" in Android settings
4. Open the APK file on your device and install

## App Configuration
- **Package Name:** `com.qrmaster.app`
- **Minimum SDK:** API 24 (Android 7.0)
- **Target SDK:** API 34 (Android 14)
- **Permissions:** INTERNET, ACCESS_NETWORK_STATE, CAMERA

## Customization
1. **Web App URL:** If you want to load from a live server instead of local assets:
   - Edit `MainActivity.kt`
   - Change `webView.loadUrl("file:///android_asset/index.html")`
   - To `webView.loadUrl("https://your-domain.com/")`

2. **App Icon:** Replace PNG files in `res/mipmap-*` folders

3. **Permissions:** Modify in `AndroidManifest.xml` and `MainActivity.kt`

## Troubleshooting

### Camera not working
- Ensure camera permission is granted
- Check AndroidManifest.xml for camera permission

### White screen
- Check if index.html loads correctly in WebView
- Verify JavaScript is enabled and file access allowed

### Build fails
- Clean project: `.\gradlew clean`
- Invalidate cache in Android Studio
- Check that Android SDK is properly installed

## Release Build (Signed APK)
To create a release APK for Play Store:

1. Create a keystore: `keytool -genkey -v -keystore release.keystore -alias alias_name -keyalg RSA -keysize 2048 -validity 10000`
2. Add to `android-app/app/build.gradle` in the android > signingConfigs section
3. Run: `.\gradlew assembleRelease`

## File Structure
```
android-app/
├── build.gradle                 # Root build file
├── gradlew                      # Gradle wrapper (Unix)
├── gradlew.bat                  # Gradle wrapper (Windows)
├── app/
│   ├── build.gradle             # App build file
│   ├── src/main/
│   │   ├── AndroidManifest.xml  # App manifest
│   │   ├── java/com/qrmaster/app/
│   │   │   └── MainActivity.kt  # Main activity
│   │   ├── res/values/
│   │   │   └── strings.xml      # String resources
│   │   └── assets/
│   │       └── index.html       # QRMaster PWA files
│   └── src/main/res/mipmap-*/   # App icons
├── build-apk.bat               # Windows build script
└── README-APK.md               # This file
```

## Testing
- Test QR scanning functionality
- Test QR generation and download
- Verify offline PWA features work
- Test external link handling (tel:, mailto:)

---
**Created by:** Dr Siddalingaiah H S
**Email:** hssling@yahoo.com
**Phone:** 8941087719
