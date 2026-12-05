# Changelog

## 1.3.0
- Added searchable, offline country and nationality selectors using the ISO 3166-1 catalog (249 entries) and browser-localized country names.
- Kept nationality, residence country, and education country as separate fields.
- Matched Saudi nationality to both demonyms (`Saudi`, `سعودي`) and country-name options (`Saudi Arabia`, `المملكة العربية السعودية`), including unambiguous composite labels.
- Added education-level, driving-license-type, employment-status, and yes/no driving-license selectors.
- Added legacy-value migration to stable country, degree, and license codes without discarding unknown saved values.
- Localized country, nationality, degree, and license values when a website uses plain text fields.
- Improved exact single-token label matching for fields such as `Nationality` and `Qualification`.
- Verified with matcher tests and Chromium DOM fixtures; real-world custom widgets still need site-specific testing.
