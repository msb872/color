# Color Pro

بازطراحی کامل ابزار تحلیل رنگ تصاویر؛ فارسی/انگلیسی، تم روشن/تیره، PWA و پوسته Android.

## امکانات نسخه 2
- استخراج رنگ غالب با الگوریتم quantization محلی و بدون کتابخانه یا CDN خارجی
- نمایش درصد تقریبی سهم رنگ‌ها
- نمایش HEX / RGB / HSL / HSV / CMYK و کپی سریع
- ذخیره و بازیابی پالت‌ها در حافظه محلی مرورگر
- خروجی JSON و PNG
- نمونه‌برداری رنگ از نقطه تصویر
- مقایسه پالت دو تصویر
- هارمونی‌های مکمل، هم‌جوار، سه‌گانه و مکمل شکسته
- تم روشن/تیره و زبان فارسی/انگلیسی
- PWA و آماده‌سازی APK با Capacitor

## اجرای محلی
نیازمند Node.js 20 یا بالاتر:
```bash
npm install
npm run dev
```

## ساخت نسخه وب
```bash
npm run build
```
خروجی در `dist` قرار می‌گیرد.

## انتشار روی GitHub Pages
فایل `.github/workflows/pages.yml` به‌صورت خودکار خروجی وب را با هر push به شاخه `main` منتشر می‌کند.
در مخزن GitHub از Settings > Pages، گزینه **GitHub Actions** را به‌عنوان Build and deployment انتخاب کنید.

## ساخت APK محلی
نیازمند JDK 21 و Android SDK:
```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```
فایل APK در مسیر زیر ساخته می‌شود:
`android/app/build/outputs/apk/debug/app-debug.apk`

## ساخت APK در GitHub Actions
فایل `.github/workflows/android-apk.yml` با هر push به `main` یا اجرای دستی، APK آزمایشی (Debug) می‌سازد.
پس از اتمام اجرا، از Actions > آخرین اجرای Build Android APK > Artifacts فایل `color-pro-debug-apk` را دریافت کنید.

این خروجی Debug برای نصب و آزمایش است. برای انتشار رسمی در فروشگاه‌ها، باید APK/AAB امضاشده با کلید اختصاصی تولید شود.

## نکته دقت رنگ
درصد سهم رنگ‌ها تقریبی و بر اساس نمونه‌برداری و تقسیم خوشه‌های رنگی محاسبه می‌شود. تبدیل CMYK نیز تخمینی است و به پروفایل ICC، نوع چاپگر و شرایط چاپ وابسته نیست؛ برای کار چاپخانه‌ای حساس باید از مدیریت رنگ تخصصی استفاده شود.

## حریم خصوصی
تصاویر در مرورگر و روی دستگاه پردازش می‌شوند و به سرور ارسال نمی‌شوند.
