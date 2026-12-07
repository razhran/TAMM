<div align="center">
  <img src="icons/512.png" width="112" alt="TAMM logo" />

  # TAMM — تَمّ

  **Your details. Ready when you are.**

  A bilingual, local-first browser extension for smarter form filling.

  ![License](https://img.shields.io/badge/License-MIT-123D3B)
  ![Chrome](https://img.shields.io/badge/Chrome-Supported-123D3B)
  ![Edge](https://img.shields.io/badge/Edge-Supported-123D3B)
  ![Manifest](https://img.shields.io/badge/Manifest-V3-123D3B)
  ![Languages](https://img.shields.io/badge/Languages-AR%20%7C%20EN-123D3B)

  [Download ZIP](./TAMM-v1.3.0.zip) · [How it works](#how-it-works) · [Privacy](#privacy--security) · [Developer notes](#developer-notes)
</div>

---

## Overview

TAMM was built to solve a simple, everyday problem: entering the same personal, educational and contact information on every job application. It lets you save your details once, then reuse them across Arabic and English forms whenever you choose.

Designed with Saudi recruitment websites in mind, TAMM is free, open source and runs locally without accounts, subscriptions, analytics or a backend.

## Installation (Chrome / Edge)

**[Download TAMM (ZIP)](./TAMM-v1.3.0.zip)**

1. Download the ZIP file using the link above. No cloning or build process is required.
2. Extract the ZIP and keep the `TAMM` folder on your computer.
3. Open `chrome://extensions` (Chrome) or `edge://extensions` (Edge).
4. Enable **Developer mode**, click **Load unpacked**, and select the extracted `TAMM` folder containing `manifest.json`.
5. Pin TAMM, open **My details & settings**, and enter your information.
6. Open a form, launch TAMM, scan, review the proposed values, and confirm. Review the website before submitting manually.

## Screenshots

<div align="center">
  <img src="docs/screenshots/popup.png" width="300" alt="TAMM on-demand autofill popup" />
  <img src="docs/screenshots/about.png" width="430" alt="TAMM About page" />
</div>

**Profile management**

![Personal details interface](docs/screenshots/profile.png)

**Education and qualifications**

![Education interface](docs/screenshots/education.png)

*Interface previews rendered from the original HTML, CSS and JavaScript in Chromium with simulated browser storage and sample values; not captures of an installed extension or real personal data.*

## Features

- **On-demand autofill:** scan, review and approve matching fields before filling.
- **Bilingual matching:** Arabic and English labels, aliases and localized values.
- **Smart dropdowns:** native selects and best-effort support for custom ARIA comboboxes, with field-aware matching for country, nationality, education and license types.
- **Hijri and Gregorian dates:** separate saved dates, an Umm al-Qura picker and support for explicitly labeled split date fields.
- **Manual fill:** right-click an editable field and select TAMM to choose a saved value.
- **Saudi National Address:** detailed address fields including building number, postal code and short address.
- **Flexible profiles:** additional education and work records can be activated individually; custom fields support user-defined aliases.
- **Backup and restore:** local JSON export/import and deletion controls.
- **Accessible language and appearance options:** Arabic RTL, English LTR, and light, dark or system themes.

## How it works

1. **Save:** Enter your information in My details & settings.
2. **Scan:** Open a form and launch TAMM. The extension reads field metadata and available options in the active page.
3. **Match:** A local, deterministic engine compares field labels and attributes with the saved profile and bilingual dictionaries.
4. **Review:** Select the proposed values you want to fill. Uncertain or unmatched fields are skipped.
5. **Fill:** Confirm the operation. TAMM writes approved values and reports the outcome. Review the destination form and submit it yourself.

```mermaid
flowchart LR
    A[Active form] --> B[Field scanner]
    B --> C[Local matcher]
    D[Local profile] --> C
    C --> E[Review and approval]
    E --> F[Fill approved fields]
    F --> G[Verify outcome]
```

## Supported information

| Category | Examples |
| --- | --- |
| Personal | Full and individual names, gender, nationality, marital status, blood type |
| Identification | National ID, issuance location, issue and expiry dates |
| Contact | Phone, email, emergency contact |
| Address | Country, city, district, street, Saudi National Address |
| Education | Qualification, institution, major, GPA, graduation date |
| Employment | Experience, employment status, relocation preferences |
| Driving | License possession and type |
| Custom | User-defined information and aliases |

## Bilingual matching engine

TAMM uses normalized field names, bilingual aliases and canonical values rather than a cloud translation service or an LLM. Country and nationality selectors cover 249 ISO 3166-1 entries, using the browser's local `Intl.DisplayNames` API. Nationality and residence country remain independent.

| Saved value | Example equivalent website option |
| --- | --- |
| أعزب | Single |
| ذكر | Male |
| سعودي | Saudi / Saudi Arabian / Saudi Arabia |
| المملكة العربية السعودية | Saudi Arabia |
| دبلوم متوسط | Intermediate Diploma / Diploma |

These are examples of supported equivalences, not a guarantee that every website uses recognizable labels. Ambiguous options are left alone.

## Developer notes

### Technology and architecture

Built with JavaScript, HTML, CSS and Manifest V3 APIs. No build step or external runtime packages are required. The extension separates profile management, matching, page interactions and user approval.

| Module | Responsibility |
| --- | --- |
| `schema.js` | Profile schema, localization, aliases, normalization and backup validation |
| `engine.js` | Deterministic field and option matching |
| `page.js` | DOM scanning, filling and verification |
| `background.js` | Service worker and right-click integration |
| `popup.js` | Scan, review and consent workflow |
| `options.js` | Profile management and preferences |
| `manual.js` | Manual value selection |
| `hijri.js` | Hijri date picker |
| `about.js` | About page and manifest-derived version |

### Project structure

```text
TAMM/
├── icons/                 # Logo and browser icons
├── tests/                 # Unit tests and browser fixtures
├── manifest.json          # Manifest V3 configuration
├── background.js          # Service worker
├── schema.js              # Profile and localized dictionaries
├── engine.js              # Matching engine
├── page.js                # DOM integration
├── hijri.js               # Calendar picker
├── popup.html / popup.js
├── options.html / options.js
├── manual.html / manual.js
├── about.html / about.js / about.css
├── style.css
├── PRIVACY.md
├── SECURITY.md
└── LICENSE
```

### Permissions

| Permission | Purpose |
| --- | --- |
| `activeTab` | Temporary access to the active page following user interaction |
| `scripting` | Run the scanner and filler on demand |
| `storage` | Store profile data and settings locally |
| `contextMenus` | Provide the right-click manual-fill action |

No broad host permissions are requested. The extension-page CSP also sets `connect-src 'none'`.

### Running tests

Run the matching unit tests from the source directory:

```bash
node tests/matcher.test.js
```

Browser fixtures require Python, Playwright and Chromium (the supplied scripts expect Chromium at `/usr/bin/chromium`):

```bash
python tests/dom_test.py
python tests/catalog_dom_test.py
python tests/options_ui_test.py
```

The repository also includes `tests/demo.html` for synthetic form testing. These tests do not replace real-world compatibility checks.

## Privacy & security

TAMM does not transmit your profile to a TAMM server, track your activity or submit forms automatically. Your saved data and exported JSON backups are **not encrypted**. Protect your browser profile and backup files, and only fill trusted websites. Approved values become accessible to the destination website, which may process or transmit them independently.

Never store passwords, OTPs or payment credentials in TAMM. Never attach real profile data to public issues or commits. No independent security audit or browser-store certification has been performed.

See [Privacy Policy](PRIVACY.md) and [Security Policy](SECURITY.md).

## Compatibility & limitations

Standard text fields, native selects, radio groups and common date inputs are supported. Some custom dropdowns, dependent options and nonstandard calendars require manual input or a fresh scan. Cross-origin iframes, checkbox groups and closed shadow roots are not supported. TAMM does not upload files, solve CAPTCHA, click Next or submit applications. Additional education/work records must be activated individually. Chrome and Edge compatibility is intended; not every site or browser build has been verified.

## Latest update

- Added searchable bilingual country and nationality selectors covering 249 entries, with Saudi nationality matching both demonyms and country names.
- Improved degree, driving-license and employment option matching, including localization of text values and migration of older profiles.
- Added an About TAMM page, accessible from the popup and profile interface, with the current version, project description, MIT license and developer contact icons.

## Contributing

Contributions are welcome, particularly bilingual field aliases, dropdown compatibility, accessibility, localization and test fixtures. When reporting a bug, include the browser, expected behavior, actual behavior and a sanitized form example. Keep all personal information out of reports.

## License

TAMM is released under the [MIT License](LICENSE).

---

<div align="center">
  <strong>Designed & developed by Raed AlZahrani</strong>

  [GitHub](https://github.com/razhran) · [X](https://x.com/razhran) · [Email](mailto:Rudyzhrani@gmail.com)

  Made in Saudi Arabia 🇸🇦

  <sub>Your details. Ready when you are.</sub>
</div>
