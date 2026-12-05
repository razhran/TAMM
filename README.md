<div align="center">

<img src="icons/128.png" width="96" alt="TAMM Logo">

# TAMM — تَمّ

**Your details. Ready when you are.**

A bilingual, local-first browser extension that makes repetitive forms effortless.

![Version](https://img.shields.io/badge/version-1.3.0-123D3B)
![License](https://img.shields.io/badge/license-MIT-123D3B)
![Manifest](https://img.shields.io/badge/Manifest-V3-123D3B)
![Privacy](https://img.shields.io/badge/privacy-local--first-123D3B)
![Languages](https://img.shields.io/badge/languages-AR%20%7C%20EN-123D3B)

</div>

## Overview

TAMM is a free, open-source browser extension designed to simplify repetitive form filling, particularly job applications.

Born from the frustration of repeatedly entering the same personal information across recruitment websites, TAMM turns your saved details into a reusable local profile.

Save your information once, review matched fields, and fill forms in seconds.

No accounts. No subscriptions. No external servers.

## Features

- **Smart Autofill** — Detects and matches form fields using a bilingual matching engine.
- **Bilingual Matching** — Understands Arabic and English field labels, values, and common variations.
- **Intelligent Dropdown Matching** — Handles education levels, nationalities, countries, marital status, and driving licenses.
- **Hijri & Gregorian Dates** — Supports separate calendar systems and segmented date fields.
- **Manual Autofill** — Access saved information directly through the browser's right-click menu.
- **Saudi National Address** — Supports detailed national address information.
- **Custom Fields** — Save additional information tailored to your needs.
- **Backup & Restore** — Export and import your local profile.
- **Modern Interface** — Arabic RTL, English LTR, and light and dark themes.
- **Local-First Architecture** — No external runtime dependencies or cloud services.

## How It Works

1. Save your personal details in TAMM.
2. Open a website containing a form.
3. Launch TAMM and scan the page.
4. Review the detected fields.
5. Confirm autofill.

Unmatched fields are left untouched, and forms are never submitted automatically.

## Supported Information

| Category | Supported Data |
|---|---|
| Personal | Names, gender, nationality, marital status and blood type |
| Identification | National ID, issuance location and expiration dates |
| Contact | Phone numbers, email and emergency contacts |
| Address | Country, city, district, street and Saudi National Address |
| Education | Qualification, institution, major, GPA and graduation date |
| Employment | Experience, employment status and relocation preferences |
| Driving | License possession and license type |
| Custom | User-defined fields |

## Bilingual Matching Engine

TAMM uses a deterministic matching engine and localized value dictionaries instead of external AI services.

Different representations of the same information can be recognized automatically.

| Arabic | English |
|---|---|
| أعزب | Single |
| ذكر | Male |
| دبلوم متوسط | Intermediate Diploma |
| سعودي | Saudi Arabian |
| المملكة العربية السعودية | Saudi Arabia |

The engine also supports country and nationality matching across 249 countries and territories.

## Installation

TAMM supports Google Chrome and Microsoft Edge.

1. Download or clone this repository.
2. Open `chrome://extensions` or `edge://extensions`.
3. Enable Developer Mode.
4. Select **Load unpacked**.
5. Choose the folder containing `manifest.json`.
6. Pin TAMM to your browser toolbar.

No build process or package installation is required.

## Privacy by Design

TAMM is built around local-first principles.

- No external servers.
- No analytics or tracking.
- No account registration.
- No permanent access to all websites.
- No automatic form submission.
- User confirmation before filling.

Profile data and exported backups are stored without encryption. Users should protect their browser profiles and backup files, particularly when storing identification information.

Approved values become accessible to the destination website.

See [Privacy Policy](PRIVACY.md) and [Security Policy](SECURITY.md) for more information.

## Technology

| Technology | Purpose |
|---|---|
| JavaScript | Core application logic |
| HTML5 | Extension interfaces |
| CSS3 | Visual design and themes |
| Manifest V3 | Browser extension architecture |
| Chrome Extension APIs | Storage, scripting and context menus |
| Intl API | Country localization and calendar support |

## Project Structure

```text
TAMM/
├── icons/
├── tests/
├── manifest.json
├── background.js
├── engine.js
├── schema.js
├── hijri.js
├── page.js
├── popup.html
├── popup.js
├── options.html
├── options.js
├── manual.html
├── manual.js
├── style.css
├── PRIVACY.md
├── SECURITY.md
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## Testing

Run the matching engine tests locally:

```bash
node tests/matcher.test.js
```

Additional browser-based tests are available in the `tests/` directory and require Python, Playwright, and Chromium.

## Current Status

TAMM v1.3.0 is prepared for its first public release.

Standard form controls are supported, while some custom dropdowns, third-party widgets, and nonstandard calendars may require manual input.

Compatibility improvements will continue through real-world testing and community feedback.

## Contributing

Contributions are welcome.

Bug reports, improved field aliases, localization improvements, and browser compatibility fixes are particularly appreciated.

Please avoid including personal information or real profile backups in public issues.

## License

Released under the [MIT License](LICENSE).

---

<div align="center">

**TAMM — تَمّ**

*Your details. Ready when you are.*

Built to make everyday digital tasks a little simpler.

🇸🇦 Made in Saudi Arabia

</div>
