# EMS-LearnType

**آموزش رایگان تایپ ده‌انگشتی فارسی و انگلیسی | Free Persian & English touch typing**

یک برنامه سبک، مستقل و چندکاربره برای یادگیری تایپ و افزایش سرعت؛ بدون تبلیغات، اشتراک یا نیاز به اینترنت پس از نصب.

A lightweight, self-hosted, multi-user typing trainer. Learn at your own pace, without ads or subscriptions.

![Bilingual keyboard and finger guide](static/keyboard-guide.svg)

[تصاویر واقعی پنل فارسی، انگلیسی و مدیریت کاربران | Real practice & admin screenshots (ZIP)](https://github.com/emsebi/EMS-LearnType/actions/runs/46419313575/artifacts/15377578981)

## امکانات | Features

| فارسی | English |
| --- | --- |
| آموزش مرحله‌ای حروف فارسی و انگلیسی | Progressive Persian & English letter lessons |
| تمرین کلمات واقعی با حروف آموزش‌داده‌شده | Real words using learned letters |
| کلمات پرکاربرد، متن طولانی و متن دلخواه | Common words, long passages and custom text |
| کیبورد رنگی و راهنمای انگشت مناسب | Color-coded keyboard and finger hints |
| نمایش سرعت، دقت، زمان و خطا | Live WPM, accuracy, time and errors |
| توقف روی حرف اشتباه تا اصلاح آن | Error highlighting and correction |
| صدای ضربه کلید، قابل خاموش کردن | Optional percussive keystroke sound |
| تمرین اختیاری اعداد با پذیرش 7، ۷ و ٧ | Optional number practice with equivalent digit forms |
| حساب مستقل و ذخیره پیشرفت هر کاربر | Individual accounts and saved progress |
| تم روشن و تاریک | Light and dark themes |
| تنظیم خودکار صفحه تمرین بر اساس عرض و ارتفاع پنجره | Responsive practice layout for different viewport sizes |
| تصویر گواهی داخلی پایان دوره | Downloadable internal completion certificate |

حداقل دقت قبولی هر درس ۹۰٪ است. گواهی پایان دوره داخلی و غیررسمی است.

Lessons require at least 90% accuracy. The completion certificate is informal, not an accredited qualification.

## نصب | Installation

Requirements: Docker + Docker Compose.

```bash
git clone https://github.com/emsebi/EMS-LearnType.git
cd EMS-LearnType
docker compose up -d --build
```

Open / آدرس پنل: `http://SERVER-IP:8095`

## راه‌اندازی مدیر | First-run setup

- **نصب جدید / Fresh install:** اولین صفحه برای ساخت حساب مدیر است؛ نام کاربری، نام کامل و رمز عبور (حداقل ۸ کاراکتر) را وارد کنید. Create your administrator in the first-run screen before allowing other users to access the instance.
- **کاربران / Learners:** پس از ساخت مدیر، ثبت‌نام و ورود عادی فعال می‌شود. Regular registration becomes available after administrator setup.
- **مدیریت / Admin:** پس از ورود مدیر، گزینه مدیریت کاربران نمایش داده می‌شود. Administrators can list, create, enable, disable and delete regular users, reset their passwords and view their lesson progress.

حذف کاربر، پیشرفت همان کاربر را نیز حذف می‌کند. غیرفعال‌سازی پیشرفت را حفظ می‌کند. / Deletion removes the selected user's progress; disabling preserves it.

## بازیابی مدیر | Administrator recovery

برای نصب قدیمی دارای حساب کاربری یا فراموشی رمز مدیر، از ترمینال سرور و داخل پوشه پروژه اجرا کنید:

For a legacy installation with existing accounts, or a forgotten administrator password, run from the project directory on the server:

```bash
docker compose exec learntype python app.py admin USERNAME
```

به جای `USERNAME` نام کاربری موجود را وارد کنید. رمز جدید را دو بار در ترمینال وارد کنید. حساب موجود به مدیر تبدیل می‌شود و پیشرفت آموزشی حفظ خواهد شد.

Replace `USERNAME` with an existing username. Enter the new password twice interactively. The account becomes an administrator without losing its progress.

## به‌روزرسانی | Update

```bash
git pull --ff-only
docker compose up -d --build
```

اطلاعات در Volume با نام `typing-data` ذخیره می‌شوند. قبل از به‌روزرسانی بکاپ بگیرید؛ از `docker compose down -v` برای توقف عادی استفاده نکنید، زیرا Volume را حذف می‌کند.

SQLite accounts and progress persist in the Compose volume `typing-data`. Back it up before updating. Do not remove the volume during routine updates.

## امنیت و تست | Security & testing

- Passwords are hashed; admin APIs require administrator authorization. / رمزها هش شده و دسترسی مدیریت محدود به مدیر است.
- Use on a trusted LAN. For remote access, configure HTTPS and rate limiting on a reverse proxy, and pass `HTTPS=1` to the container environment for secure cookies. / برای دسترسی بیرونی HTTPS و محدودیت درخواست تنظیم کنید.
- [Docker & browser smoke test — successful](https://github.com/emsebi/EMS-LearnType/actions/runs/46419313575): first-run setup, practice in both languages, digit input and progress restoration. Full admin lifecycle and exact keyboard sound fidelity are not covered by this test.

## سازنده و حمایت مالی | Author & Donate

**EMSebi** · [GitHub](https://github.com/emsebi) · [Telegram @EMSebi](https://t.me/EMSebi)

- [حمایت ریالی | Iranian rial support](https://reymit.ir/EMSebi)
- BTC: `bc1qy5ktdduz7p23nds67u4tmpa3se4cetxsnurzr0`
- USDT (TRC20): `TTtgCYCdWR8PxdacyWgaRPX6cj4raD2BxH`

Inspired by the typing-training concept of Typeo; independent implementation and content.
