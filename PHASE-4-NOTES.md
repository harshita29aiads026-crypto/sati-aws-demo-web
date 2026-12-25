# Phase 4 — Contact Page

## What changed

- Rebuilt `contact.html` as a warm editorial Contact Studio, retaining the existing shared navigation, footer and brand system.
- Added a new illustrated hero treatment with a paper-note motif instead of the previous empty decorative circle.
- Added three enquiry-intent cards: learning, events/workshops, and projects/collaboration. Each preselects the matching topic in the form.
- Added verified campus location text and a Google Maps search link for Samrat Ashok Technological Institute, Vidisha.
- Kept email and social details explicitly pending confirmation rather than inventing addresses or profiles.
- Added a validated contact form with name, email, topic and message fields, a live character counter, copy-to-clipboard fallback and accessible live status messages.
- Added two optional integration settings in `js/contact.js`: a form-service endpoint for direct POST submissions, or a verified club email for a `mailto:` draft.
- Added a transparent notice explaining that the form is not delivered until an official endpoint or inbox is configured.
- Added a short FAQ and a link back to the Resources library.
- Added `CONTACT-SETUP-GUIDE.md` with the setup steps and privacy checks.
- Preserved the Home, Events and Resources pages, shared styles, scripts, resource catalogue and original local GLB model.

## Contact form behaviour

The club has not yet supplied an official inbox or form endpoint. Both configuration values are intentionally blank. Until the club confirms a destination, the form validates and copies the prepared message, and clearly tells the visitor that it has not been delivered.

For direct submissions, configure `CONTACT_FORM_ENDPOINT` in `js/contact.js` with a club-owned, verified endpoint. For a draft in the visitor's email client, configure `CONTACT_EMAIL` with the verified club inbox. The form must be tested with a real inbox before production deployment.

## Verification performed

- JavaScript syntax check for all page scripts.
- HTML document parsing and duplicate-ID checks.
- CSS parsing and local script/style/image/model reference checks.
- Contact form field, label, required attribute and status-region checks.
- Relative navigation checks across the four pages.
- ZIP archive integrity check.

A full browser form submission test requires the club to configure its official delivery endpoint and should be completed before public deployment.
