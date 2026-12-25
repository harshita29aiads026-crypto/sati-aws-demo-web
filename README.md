# AWS Club SATI — Warm Editorial Edition (Phase 5)

A responsive four-page static website for AWS Club SATI, built with HTML, CSS and vanilla JavaScript. The visual identity uses warm ivory, deep ink navy, AWS amber and muted sage.

## What's included

- `index.html` — Home page with an editorial split hero and the supplied 3D GLB model as a supporting visual.
- `events.html` — Events Journal with upcoming-event status, event-format overview, filterable past-event archive and verified-content empty states.
- `resources.html` — AWS learning library with guided learning paths, curated official AWS destinations, live search, topic/level/format filters and sorting.
- `contact.html` — Contact Studio with enquiry topics, campus information, validated message form, FAQ and a transparent delivery fallback.
- `404.html` — Branded not-found page.
- `css/styles.css` — Shared warm editorial design system and responsive layouts.
- `js/main.js` — Mobile navigation, sticky header state, scroll reveal, back-to-top and resource search shortcut.
- `js/events.js` — Events-page data rendering and archive filters.
- `js/resources.js` — Resource catalogue data, card rendering, live filters and sorting.
- `js/contact.js` — Contact form validation, message preparation, copy fallback and optional submission/email integrations.
- `CONTACT-SETUP-GUIDE.md` — How to connect a verified form endpoint or club inbox safely.
- `EVENTS-CONTENT-GUIDE.md` — Fields and examples for adding verified events.
- `RESOURCES-SOURCE-GUIDE.md` — Official URLs, content caveats and instructions for editing the resource catalogue.
- `PHASE-1-NOTES.md`, `PHASE-3-NOTES.md`, `PHASE-4-NOTES.md` — Phase summaries and verification records.
- `assets/models/aws-logo.glb` — The 3D logo supplied for this website.
- `assets/images/favicon.svg` — Favicon matching the warm palette.
- `_headers`, `robots.txt` — Cloudflare Pages security headers and crawl rules. Cloudflare Pages automatically maps HTML files to clean URLs; no custom `_redirects` file is included.
- `DEPLOYMENT-GUIDE.md` — Static-site deployment instructions for Cloudflare Pages.
- `PHASE-5-NOTES.md` — Final QA and known limitations.

## Phase 5 — Final polish and deployment preparation

- Branded 404 page and Cloudflare Pages configuration files (`_headers`, `_redirects`, `robots.txt`).
- Correct dynamic resource-card reveal behaviour and resource deep-link scrolling.
- Event format labels now match the archive filter categories.
- Open Graph and Twitter summary metadata are included; domain-specific canonical URLs and sitemap are intentionally deferred until the final hostname is known.
- See `DEPLOYMENT-GUIDE.md` and `PHASE-5-NOTES.md` for deployment and QA details.

## Phase 4 — Contact page

The Contact page now includes:

1. A message-themed editorial hero illustration.
2. Topic cards for learning, events/workshops, and projects/collaboration.
3. Campus location information for SATI, Vidisha.
4. A form for name, email, topic and message, with browser validation and a message character counter.
5. A copy-to-clipboard fallback and clear delivery status.
6. A short FAQ and a link to the learning library.

### Important: configure message delivery before launch

The club has not provided an official inbox or form endpoint, so both settings in `js/contact.js` are intentionally blank. The page does not pretend that a message has been delivered. Until configured, it prepares and copies the message.

To send submissions directly, configure a club-owned form endpoint in `CONTACT_FORM_ENDPOINT`. Alternatively, configure a verified official inbox in `CONTACT_EMAIL` to open an email draft in the visitor's email application. Follow `CONTACT-SETUP-GUIDE.md` and test with the real club inbox before publishing.

## Run locally

### VS Code Live Server

1. Extract the ZIP.
2. Open the extracted project folder in VS Code.
3. Install or enable the **Live Server** extension if needed.
4. Right-click `index.html` and choose **Open with Live Server**.

### Python

Open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

No npm install or build step is required. A network connection is needed for Google Fonts and the external model-viewer component on the Home page; the 3D model file itself is bundled locally.

## Editing content

- Edit page copy in the relevant HTML file.
- Change shared colours, typography, spacing and responsive styles in `css/styles.css`.
- Add confirmed upcoming and past events to the arrays in `js/events.js`; see `EVENTS-CONTENT-GUIDE.md`.
- Add or edit learning resources in the `resources` array in `js/resources.js`; see `RESOURCES-SOURCE-GUIDE.md`.
- Configure contact delivery only after the club confirms an official inbox or form endpoint; see `CONTACT-SETUP-GUIDE.md`.
- Do not publish invented event information, contact details or registration links.

## Recommended checks

Test all four navigation paths, the mobile menu, resource search and filters, sorting, event archive filters, contact field validation, copy fallback, configured form delivery, the 3D model, keyboard focus visibility and reduced-motion behaviour. Check narrow mobile widths for horizontal overflow.
