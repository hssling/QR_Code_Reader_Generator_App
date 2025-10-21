@echo off
echo Building QRMaster Android APK...

REM Navigate to android-app directory
cd android-app

REM Build the APK
echo Building debug APK...
call gradlew assembleDebug

REM Check if APK was created successfully
if exist "app\build\outputs\apk\debug\app-debug.apk" (
    echo ✓ APK built successfully!
    echo APK location: app\build\outputs\apk\debug\app-debug.apk
    echo.
    echo Copying APK to root directory...
    copy "app\build\outputs\apk\debug\app-debug.apk" "..\qrmaster-debug.apk"
    echo ✓ APK ready: qrmaster-debug.apk
) else (
    echo ✗ APK build failed!
    pause
    exit /b 1
)

REM Build release APK if keystore is available
echo Building release APK...
call gradlew assembleRelease

if exist "app\build\outputs\apk\release\app-release.apk" (
    echo ✓ Release APK built successfully!
    echo APK location: qrmaster-release.apk
    copy "app\build\outputs\apk\release\app-release.apk" "..\qrmaster-release.apk"
) else (
    echo Info: Release APK not built (signing config missing)
)

echo.
echo QRMaster Android APK creation complete!
pause
