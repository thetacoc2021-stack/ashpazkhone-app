# ساخت APK بدون Android Studio

پروژه‌ی Android WebView داخل پوشه‌ی `android` آماده است و فایل‌های وب اصلی را هنگام build به‌صورت خودکار داخل APK کپی می‌کند.

## روش ابری با GitHub Actions

1. این پوشه را در یک repository جدید GitHub قرار دهید.
2. به بخش **Actions** بروید.
3. workflow با نام **Build Ashpazkhone APK** را انتخاب کنید.
4. روی **Run workflow** بزنید.
5. بعد از پایان build، از بخش **Artifacts** فایل `ashpazkhone-debug-apk.zip` را دانلود کنید.
6. ZIP را extract کنید و فایل `app-debug.apk` را روی گوشی نصب کنید.

در این روش Android Studio روی کامپیوتر شما نصب نمی‌شود؛ Java، Android SDK و Gradle روی runner ابری GitHub آماده می‌شوند.
