# Phase 3 — Resources Library

## What changed

- Replaced the short starter list on `resources.html` with a structured learning hub.
- Added three curated learning routes: cloud foundations, a first hands-on build, and architecture fundamentals.
- Added 16 resource entries in `js/resources.js`, all pointing to official AWS pages.
- Added live text search across titles, summaries, topics, formats and tags.
- Added topic, experience-level and format filters, plus recommended, alphabetical and beginner-first sorting.
- Added a clear-filters action and a friendly no-results state.
- Added a cost-awareness section linking to current AWS Free Tier FAQs and the AWS Pricing Calculator.
- Added `RESOURCES-SOURCE-GUIDE.md` documenting source URLs, editing fields and access/cost caveats.
- Updated old footer links on the other pages to point to valid resource-card anchors.
- Preserved Home, Events, Contact, the shared styling and the original local GLB asset.

## Verification performed

- `node --check` passed for `main.js`, `events.js` and `resources.js`.
- Four HTML pages were parsed.
- Local script, stylesheet, favicon and model references were checked.
- Learning-path and cross-page resource anchors were checked against the resource catalogue.
- Resource IDs are unique; topic, level and format values match the available filters.
- CSS was parsed with no syntax errors.
- GLB asset presence and file size were checked.

A full browser visual interaction test was blocked by the local browser execution policy in the build environment. Please open the project with VS Code Live Server to review its final appearance and interactions on your machine.
