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
| بانک گسترده کلمات، متن آموزشی طولانی و متن دلخواه | Extended vocabulary, educational passages and custom text |
| ۳۸ موضوع، ۷۶ متن فارسی و انگلیسی، انتخاب موضوع و طول تمرین | 38 topics, 76 bilingual passages, topic and length selection |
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

## تمرین پیشرفته | Advanced practice

در بخش متن طولانی، موضوع مورد علاقه و طول تمرین (۱، ۳ یا ۵ متن) را انتخاب کنید. موضوعات شامل علم و طبیعت، فناوری و امنیت، مهارت‌های زندگی، سلامت، سواد مالی و فرهنگ هستند. بانک اولیه شامل ۷۶ متن و بیش از ۴۰۰۰ واژه در مجموع متن‌هاست. کلمات تمرینی نیز از این بانک گسترش یافته‌اند. ترتیب متن‌ها در هر موضوع و زبان روی همان مرورگر چرخشی است و پیش از پایان یک دور دوباره انتخاب نمی‌شوند؛ تغییر موضوع ممکن است باعث تکرار متن مشترک شود. منابع آموزشی در کنار متن‌های دارای مرجع نمایش داده می‌شوند.

Choose a topic and one, three or five passages in long-text mode. The offline library contains 76 original bilingual educational passages across six categories, with source links where applicable. Vocabulary practice draws from the expanded library. Reading rotation is stored locally per account, language and topic on the current browser.

## نصب | Installation

روی ماشین خام Ubuntu/Debian، Git را نصب و اسکریپت نصب را اجرا کنید. در صورت وجود بسته‌های سازگار در مخزن سیستم‌عامل، اسکریپت Docker و Compose v2 را نصب می‌کند؛ در غیر این صورت نصب رسمی Compose v2 لازم است.

On a fresh Ubuntu/Debian machine, install Git and run the interactive installer. It installs Docker and Compose v2 when supported by the distribution packages.

```bash
sudo apt update && sudo apt install -y git
git clone https://github.com/emsebi/EMS-LearnType.git
cd EMS-LearnType
sudo bash install.sh
```

اسکریپت پورت (پیش‌فرض 8095)، نام کاربری مدیر، نام نمایشی و رمز عبور را می‌پرسد. رمز مخفی و دو بار دریافت می‌شود. حساب قبلی در اجرای دوباره تغییر نمی‌کند.

The installer prompts for the panel port (default 8095), administrator username, display name and hidden password confirmation on a fresh install. Existing accounts are not overwritten.

Open / آدرس پنل: `http://SERVER-IP:PORT`

### تغییر پورت | Change port

```bash
sudo bash install.sh port
```

پورت در فایل محلی `.env` ذخیره می‌شود. همان پوشه و همان نام پروژه Compose را حفظ کنید تا Volume موجود باقی بماند. تغییر نام کاربری، نام نمایشی و رمز مدیر از بخش Admin → Administrator settings با تایید رمز فعلی امکان‌پذیر است.

The port is persisted in local `.env`. Keep the same Compose project name and directory to reuse the existing data volume. Administrator settings in the web panel support username, display name and password changes after current-password verification.

### نصب دستی | Manual Docker setup

```bash
docker compose up -d --build
```

در نصب دستی بدون مدیر، اولین صفحه وب ساخت مدیر است. Complete setup before allowing other users to access the instance.

## راه‌اندازی مدیر | First-run setup

- **نصب دستی جدید / Fresh manual install:** اولین صفحه برای ساخت حساب مدیر است؛ نام کاربری، نام کامل و رمز عبور (حداقل ۸ کاراکتر) را وارد کنید. Create your administrator in the first-run screen before allowing other users to access the instance.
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
sudo bash install.sh update
```

اطلاعات در Volume با نام `typing-data` ذخیره می‌شوند. قبل از به‌روزرسانی بکاپ بگیرید؛ از `docker compose down -v` برای توقف عادی استفاده نکنید، زیرا Volume را حذف می‌کند.

SQLite accounts and progress persist in the Compose volume `typing-data`. Back it up before updating. Do not remove the volume during routine updates.

## امنیت و تست | Security & testing

- Passwords are hashed; admin APIs require administrator authorization. / رمزها هش شده و دسترسی مدیریت محدود به مدیر است.
- Use on a trusted LAN. For remote access, configure HTTPS and rate limiting on a reverse proxy, and pass `HTTPS=1` to the container environment for secure cookies. / برای دسترسی بیرونی HTTPS و محدودیت درخواست تنظیم کنید.
- [Docker & browser smoke test — successful](https://github.com/emsebi/EMS-LearnType/actions/runs/46419313575): first-run setup, practice in both languages, digit input and progress restoration. Full admin lifecycle and exact keyboard sound fidelity are not covered by this test.

## سازنده و حمایت مالی | Author & Donate

**EMSebi** · [GitHub](https://github.com/emsebi) · [Telegram @EMSebi](https://t.me/EMSebi)

⭐ [Star on GitHub | با ستاره دادن از پروژه حمایت کنید](https://github.com/emsebi/EMS-LearnType)

- [حمایت ریالی | Iranian rial support](https://reymit.ir/EMSebi)
- BTC: `bc1qy5ktdduz7p23nds67u4tmpa3se4cetxsnurzr0`
- USDT (TRC20): `TTtgCYCdWR8PxdacyWgaRPX6cj4raD2BxH`

Inspired by the typing-training concept of Typeo; independent implementation and content.
