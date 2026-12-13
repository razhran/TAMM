<div align="center">

# TAMM — تَمّ
**Your details. Ready when you are.**

![Version](https://img.shields.io/badge/version-1.5.0-123D3B) ![License](https://img.shields.io/badge/license-MIT-123D3B) ![Manifest](https://img.shields.io/badge/Manifest-V3-123D3B)

</div>

A bilingual, local-first Manifest V3 browser extension for repetitive forms, especially Saudi job applications. No account, server, analytics, or build step.

## Installation (Chrome / Edge)

**[Download TAMM v1.5.0 (ZIP)](./TAMM-v1.5.0.zip)**

1. Download the ZIP file using the link above. No cloning or build process is required.
2. Extract the ZIP and keep the `TAMM` folder on your computer.
3. Open `chrome://extensions` (Chrome) or `edge://extensions` (Edge).
4. Enable **Developer mode**, click **Load unpacked**, and select the extracted `TAMM` folder containing `manifest.json`.
5. Pin TAMM, open **My details & settings**, and enter your information.
6. Open a form, launch TAMM, scan, review the proposed values, and confirm. Review the website before submitting manually.

## Features
- Arabic/English interface, RTL/LTR, six appearance choices (system, Classic, Graphite, Midnight, OLED and Mist).
- Saudi national ID and separate Gregorian/Hijri dates, national address, contact, qualifications, employment, custom fields.
- Additional education/work records can be activated individually; not automatically mapped to multiple repeated form sections.
- Exact/strong bilingual field matching, native selects, date inputs, split date fields when explicitly labelled, radio groups, and best-effort ARIA comboboxes.
- Existing field values are preserved unless an explicit reviewed replacement is approved; unmatched fields are skipped. Re-scan after dependent options or subsequent application steps appear.
- JSON backup/import, local deletion, no dependencies.

## About TAMM

The inline About panel displays the current version, project description, MIT license, and developer contact icons.

## Privacy and limitations
Local data and exported backups are **not encrypted**. Do not store passwords, OTPs or banking credentials. The destination website can read values you approve for insertion, including while typing into a searchable combobox. Only use trusted sites. The extension does not submit forms, click Next, or upload files. Site code may still react to input events. Cross-origin iframes, nonstandard calendars, checkbox groups and closed shadow roots are not supported. Some dynamic widgets will require manual input. No guarantee of compatibility with every website. No security audit or store certification has been performed.

## Developer notes
`schema.js`: profile schema, aliases, normalization and backup validation. `engine.js`: local matching. `page.js`: on-demand isolated DOM scanning and filling. `popup.js`: review and consent. `options.js`: profile management. Permissions: `activeTab`, `scripting`, `storage`, and `contextMenus` (the last one is required for the requested right-click manual-fill action). No broad host permissions. No external runtime packages. Test with `node tests/matcher.test.js`, `python tests/dom_test.py`, `python tests/catalog_dom_test.py`, and `python tests/options_ui_test.py` (Python Playwright and Chromium required for browser tests). The synthetic form is also available in `tests/demo.html`. Never commit actual backups.

MIT license. The logo is a vector reconstruction of the selected Form Completion concept. Public release name/trademark availability has not been verified.

## Latest update — 1.5.0

This stable project release promotes the tenth 1.4 beta without changing the matching engine, execution engine, permissions or profile storage format.

- Collapsible personal, contact/address, education and employment categories; aligned bilingual fields and saved counts.
- Categorized manual fill with search and single-field matching; inline About panel and consistent attribution.
- Secondary education, GAT/SAAT, English tests, GPA scales (4, 5, 100), Saudi administrative regions and emergency contacts.
- Improved dynamic field discovery, delayed email confirmation, bilingual matching, toggle buttons and best-effort searchable dropdowns. Newly discovered fields and replacement values require review.
- Backup reminder once per settings session; legacy value normalization and father/middle name consolidation.
- Some searchable major controls may require manual selection or copying the saved value.

Store submission and encryption are planned for 2.0, not included in 1.5.0. Local storage and backups remain unencrypted. Back up safely before updating and keep the same installed extension entry when possible.

## Developer

Designed and developed by **Raed AlZahrani**.

[GitHub](https://github.com/razhran) · [X](https://x.com/razhran) · [Email](mailto:Rudyzhrani@gmail.com)
