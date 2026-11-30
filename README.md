# EMS-LearnType
Self-hosted Persian and English touch typing trainer by EMSebi. Independent project, inspired by Typeo's training concept, without copying its assets or course content.

## Install
```bash
git clone https://github.com/emsebi/EMS-LearnType.git
cd EMS-LearnType
docker compose up -d --build
```
Open http://SERVER-IP:8095. Use HTTPS through a reverse proxy for remote access (set HTTPS=1 for secure cookies). Back up the typing-data volume. Accounts and lesson progress persist in SQLite. Passwords are hashed.

## Prototype
Letter drills, cumulative words, common words, long and custom text, keyboard hints, synthesized key sounds, WPM, accuracy, dark/light theme, individual accounts and downloadable internal completion certificate. A lesson passes at 90% accuracy. Results are client-reported, not official certification. Browser, keyboard layout and deployment testing pending. Do not expose publicly without rate limiting.

## Support & Donate
- [Iranian rial support](https://reymit.ir/EMSebi)
- [Telegram @EMSebi](https://t.me/EMSebi)
- BTC: `bc1qy5ktdduz7p23nds67u4tmpa3se4cetxsnurzr0`
- USDT TRC20: `TTtgCYCdWR8PxdacyWgaRPX6cj4raD2BxH`
