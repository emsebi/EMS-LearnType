# EMS-LearnType
**EMS-LearnType** یک برنامه رایگان و مستقل برای یادگیری تایپ ده‌انگشتی فارسی و انگلیسی است؛ هر کاربر حساب جداگانه دارد و می‌تواند آموزش را از درس بعدی ادامه دهد.

Self-hosted Persian and English touch typing trainer by EMSebi. Independent project, inspired by Typeo's training concept, without copying its assets or course content.

![Original bilingual keyboard guide — تصویر راهنمای صفحه کلید](static/keyboard-guide.svg)

## معرفی | About

A free, self-hosted touch-typing trainer for Persian and English, with individual accounts and persistent lesson progress.

- آموزش حروف و کلمات مرحله‌ای | Progressive letter and word exercises
- تمرین متن بلند و کلمات پرکاربرد | Long passages and common words
- نمایش سرعت، دقت، خطا و کیبورد رنگی | Live WPM, accuracy, errors and finger hints
- صدای کلید و تم روشن/تاریک | Key sounds and light/dark mode
- گواهی تصویری داخلی پایان دوره | Downloadable internal completion certificate

## نمای محیط تمرین | Live practice preview

[تصاویر واقعی فارسی و انگلیسی با سرعت زنده WPM | Real browser screenshots with live WPM](https://github.com/emsebi/EMS-LearnType/actions/runs/46409621150)

تمرین حروف و کلمات بدون اعداد است؛ تمرین اعداد جداگانه و اختیاری است. اعداد فارسی، عربی و انگلیسی در ورودی معادل‌سازی می‌شوند. صدا از نوع ضربه کوتاه کلید است.

Letter and word lessons exclude digits. Optional number practice accepts Persian, Arabic and ASCII digits. Keystrokes use a short percussive click.

## نصب | Install
```bash
git clone https://github.com/emsebi/EMS-LearnType.git
cd EMS-LearnType
docker compose up -d --build
```
آدرس پنل / Open: http://SERVER-IP:8095. Use HTTPS through a reverse proxy for remote access (set HTTPS=1 for secure cookies). Back up the typing-data volume. Accounts and lesson progress persist in SQLite. Passwords are hashed.

## مدیر سامانه | Administration

در نصب تازه، اولین صفحه برای ساخت حساب مدیر است. تا آن زمان ثبت‌نام عادی غیرفعال است. پس از ورود، مدیر می‌تواند کاربران را ایجاد، غیرفعال، فعال، حذف یا رمز آن‌ها را ریست کند. حذف کاربر، سوابق آموزشی همان کاربر را نیز حذف می‌کند.

On a fresh installation, create the administrator in the first-run screen before making the instance accessible to others. Existing databases are migrated without deleting accounts or progress. For existing accounts without an administrator, use the local interactive recovery command:

```bash
docker compose exec learntype python app.py admin USERNAME
```

Enter the new password twice in the terminal. The selected existing account becomes an administrator and retains its progress. Passwords are never passed as command arguments. Existing login sessions must sign in again after migration. User management is available only to administrators.

## Prototype
Letter drills, cumulative words, common words, long and custom text, keyboard hints, synthesized key sounds, WPM, accuracy, dark/light theme, individual accounts and downloadable internal completion certificate. A lesson passes at 90% accuracy. Results are client-reported, not official certification. Browser, keyboard layout and deployment testing pending. Do not expose publicly without rate limiting.

## حمایت مالی | Support & Donate
- [Iranian rial support](https://reymit.ir/EMSebi)
- [Telegram @EMSebi](https://t.me/EMSebi)
- BTC: `bc1qy5ktdduz7p23nds67u4tmpa3se4cetxsnurzr0`
- USDT TRC20: `TTtgCYCdWR8PxdacyWgaRPX6cj4raD2BxH`
