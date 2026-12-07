<div align="center">

# TAMM — تَمّ
**Your details. Ready when you are.**

![Version](https://img.shields.io/badge/version-1.3.0-123D3B) ![License](https://img.shields.io/badge/license-MIT-123D3B) ![Manifest](https://img.shields.io/badge/Manifest-V3-123D3B)

</div>

A bilingual, local-first Manifest V3 browser extension for repetitive forms, especially Saudi job applications. No account, server, analytics, or build step.

## Installation (Chrome / Edge)

**[Download TAMM v1.3.0 (ZIP)](./TAMM-v1.3.0.zip)**

1. Download the ZIP file using the link above. No cloning or build process is required.
2. Extract the ZIP and keep the `TAMM` folder on your computer.
3. Open `chrome://extensions` (Chrome) or `edge://extensions` (Edge).
4. Enable **Developer mode**, click **Load unpacked**, and select the extracted `TAMM` folder containing `manifest.json`.
5. Pin TAMM, open **My details & settings**, and enter your information.
6. Open a form, launch TAMM, scan, review the proposed values, and confirm. Review the website before submitting manually.

## Features
- Arabic/English interface, RTL/LTR, light/dark/system themes.
- Saudi national ID and separate Gregorian/Hijri dates, national address, contact, qualifications, employment, custom fields.
- Additional education/work records can be activated individually; not automatically mapped to multiple repeated form sections.
- Exact/strong bilingual field matching, native selects, date inputs, split date fields when explicitly labelled, radio groups, and best-effort ARIA comboboxes.
- Existing field values are preserved; unmatched fields are skipped. Re-scan after dependent options or subsequent application steps appear.
- JSON backup/import, local deletion, no dependencies.

## About TAMM

The About page displays the current version, project description, MIT license, and developer contact icons.

## Privacy and limitations
Local data and exported backups are **not encrypted**. Do not store passwords, OTPs or banking credentials. The destination website can read values you approve for insertion, including while typing into a searchable combobox. Only use trusted sites. The extension does not submit forms, click Next, or upload files. Site code may still react to input events. Cross-origin iframes, nonstandard calendars, checkbox groups and closed shadow roots are not supported. Some dynamic widgets will require manual input. No guarantee of compatibility with every website. No security audit or store certification has been performed.

## Developer notes
`schema.js`: profile schema, aliases, normalization and backup validation. `engine.js`: local matching. `page.js`: on-demand isolated DOM scanning and filling. `popup.js`: review and consent. `options.js`: profile management. Permissions: `activeTab`, `scripting`, `storage`, and `contextMenus` (the last one is required for the requested right-click manual-fill action). No broad host permissions. No external runtime packages. Test with `node tests/matcher.test.js`, `python tests/dom_test.py`, `python tests/catalog_dom_test.py`, and `python tests/options_ui_test.py` (Python Playwright and Chromium required for browser tests). The synthetic form is also available in `tests/demo.html`. Never commit actual backups.

MIT license. The logo is a vector reconstruction of the selected Form Completion concept. Public release name/trademark availability has not been verified.

### v1.1.0
- Broader bilingual matching, nearby labels, and grouped Hijri date fields.
- Explicit three-part names and separate English father/grandfather names.
- Saudi mobile formatting when a nine-digit field is indicated.
- Accurate zero/partial success messaging. Existing profiles remain compatible.

## Version 1.2.0
- Full and three-part name labels use the same saved name for each language. Existing full names take precedence over older three-part values; the older value is migrated when no full name was saved. Individual name fields remain separate.
- Gender, marital status, blood type and explicit yes/no answers use dropdowns. Hijri dates use a local Umm al-Qura calendar picker. Compare saved dates with official documents; the browser's calendar implementation may extrapolate outside its official data range.
- Added emergency contact, engineering qualification, foreign degree, current employment, Jadarat registration and email confirmation matching.
- Right-click an editable field and choose TAMM — Fill from my details. Focus the intended field first and verify its label and website before confirming. The extra `contextMenus` permission enables this feature; no all-sites access is requested.
- Tests: `node tests/matcher.test.js`; optional browser fixture: `python tests/dom_test.py` (Python Playwright and Chromium required). These tests do not guarantee compatibility with every recruiting site or custom widget.


## Version 1.3.0
- Added searchable country and nationality selectors covering the ISO 3166-1 country list (249 entries), localized through the browser's built-in `Intl.DisplayNames` API. No network lookup is used.
- Country of residence, nationality, and country of study are separate profile fields. A Saudi nationality can match either a demonym such as `Saudi` / `سعودي` or a country option such as `Saudi Arabia` / `المملكة العربية السعودية`, while the residence-country field remains independent.
- Added dropdowns for education level, driving-license type, employment status, and a separate yes/no driving-license possession field.
- Migrates recognizable older text values (e.g. `سعودي`, `Saudi Arabia`, `دبلوم متوسط`, `خصوصي`) to stable internal codes while retaining unknown values.
- Expanded field-aware option matching and manual right-click matching for country, nationality, degree, and license values. Text fields also receive localized labels instead of internal codes.
- This release has unit coverage for country/nationality equivalence and legacy migration. Real-world custom dropdown compatibility still requires testing on target sites.

## Developer

Designed and developed by **Raed AlZahrani**.

[GitHub](https://github.com/razhran) · [X](https://x.com/razhran) · [Email](mailto:Rudyzhrani@gmail.com)
