# Changelog

## 1.5.0 — Stable

- Promotes 1.4 BETA.10 to the stable project release.
- Consolidated profile sections, emergency contact labels, GPA scale choices, themes, manual fill, dynamic follow-up review and backup reminder.
- Updated version and attribution; no changes to matching, execution, schema, storage or permissions from BETA.10.
- Encryption and store submission deferred to 2.0.


## 1.4 BETA.8 (manifest 1.4.7)
- Group personal details into five collapsible sections, align bilingual names and dates, and show saved counts.
- Show About inline in popup and settings with a bottom return button.
- Standardize attribution footers. No changes to schema, storage, matching or page execution.

## 1.4 BETA.7 (manifest 1.4.6)
- Fixed action popup width.
- Categorized manual fill with search, selected-field matching, confirmation and empty-state guidance.


## 1.4 BETA.6 (manifest 1.4.5)

- Wait up to 6.5 seconds for a temporarily disabled confirmation email field when a primary email is present. Reuse the saved email on a separately approved rescan; skip if a uniquely identified primary email differs.
- Add a conditional selector for all 13 Saudi administrative regions, with bilingual matching and legacy region migration.
- Normalize legacy intermediate diploma labels in profile and additional records.
- Add Graphite, Midnight, OLED and Mist palettes with visual theme selection and consistent review styling.
- Offer manual copying of saved major after a failed match; existing Other workflow remains unchanged.
- No added browser permissions, server calls or confirmation-email profile field.

## 1.4 BETA.5 (manifest 1.4.4)

- Verify dropdown values after closing their own menu; stop if an overlay cannot be dismissed safely.
- Search saved bilingual major values before probing for a unique Other option. Never select Other in the initial fill. A separate review and confirmation are required.
- Reuse saved major for clearly labeled free-text Other-major fields, or newly revealed generic fields within the same local section, with opt-in review. No new profile fields or permissions.
- Live-site option lists and dependent Other-field structure still require field testing.

## 1.4 BETA.4 (manifest 1.4.3)

- Fresh, settled full-form scans for both review of newly revealed fields and manual rescans; no cached hint-based filtering.
- Ignore invisible outline legends and zero-width placeholder text; keep the review counter left-to-right.
- Wait for owned dropdown options and verify selection; recover failed menus without submitting forms.
- Try saved English and Arabic major names for searchable controls; select only a unique equivalent option.
- Consolidate father and middle name fields; migrate legacy English middle name when the father name is empty. If both exist, the father name takes precedence.
- Preserve local storage, existing permissions and explicit review of replacement choices.

## 1.4 BETA.3 (manifest 1.4.2)
- Discover binary ARIA toggle groups, require explicit opt-in for changing existing answers.
- Improve MUI-like select opening, nearby labels and delayed listbox discovery; verify selected values.
- Distinguish secondary and higher-education graduation years by local context.
- Surface newly available matches after filling for a separate approval.
- Optional specific-specialization details, no inferred values or historical insurance answers.
- Local synthetic DOM tests based on observed academic form structure; live site not verified.

## 1.4 BETA.2 (manifest 1.4.1)
- Separate secondary school details, scores and graduation year from higher education.
- Add GAT, SAAT, English test type and score, and general GOSI registration.
- Skip time-window-specific insurance questions and unknown answers.
- Preserve existing profile format and higher-education records.

## 1.4 BETA (manifest 1.4.0)
- Explicit (Ar)/(En) field matching, possessive-name aliases, separate emergency and address translations.
- Optional height, weight and emergency relationship fields.
- Additional listbox buttons, verified select values, skipped-field explanations.
- Dependent fields require a fresh scan and approval; no automatic disclosure of newly revealed fields.
- Existing profile schema remains version 1.
- Synthetic regression tests; live KawaderX compatibility not verified.

# Changelog

## 1.4 BETA.8 (manifest 1.4.7)
- Group personal details into five collapsible sections, align bilingual names and dates, and show saved counts.
- Show About inline in popup and settings with a bottom return button.
- Standardize attribution footers. No changes to schema, storage, matching or page execution.

## 1.4 BETA.6 (manifest 1.4.5)

- Wait up to 6.5 seconds for a temporarily disabled confirmation email field when a primary email is present. Reuse the saved email on a separately approved rescan; skip if a uniquely identified primary email differs.
- Add a conditional selector for all 13 Saudi administrative regions, with bilingual matching and legacy region migration.
- Normalize legacy intermediate diploma labels in profile and additional records.
- Add Graphite, Midnight, OLED and Mist palettes with visual theme selection and consistent review styling.
- Offer manual copying of saved major after a failed match; existing Other workflow remains unchanged.
- No added browser permissions, server calls or confirmation-email profile field.

## 1.4 BETA.2 (manifest 1.4.1)
- Separate secondary school details, scores and graduation year from higher education.
- Add GAT, SAAT, English test type and score, and general GOSI registration.
- Skip time-window-specific insurance questions and unknown answers.
- Preserve existing profile format and higher-education records.

## 1.3.0
- Added searchable, offline country and nationality selectors using the ISO 3166-1 catalog (249 entries) and browser-localized country names.
- Kept nationality, residence country, and education country as separate fields.
- Matched Saudi nationality to both demonyms (`Saudi`, `سعودي`) and country-name options (`Saudi Arabia`, `المملكة العربية السعودية`), including unambiguous composite labels.
- Added education-level, driving-license-type, employment-status, and yes/no driving-license selectors.
- Added legacy-value migration to stable country, degree, and license codes without discarding unknown saved values.
- Localized country, nationality, degree, and license values when a website uses plain text fields.
- Improved exact single-token label matching for fields such as `Nationality` and `Qualification`.
- Verified with matcher tests and Chromium DOM fixtures; real-world custom widgets still need site-specific testing.

## 1.4 BETA.10
- Group contact and address fields, relocate emergency contacts in the UI, and show a once-per-session backup reminder after saving.
