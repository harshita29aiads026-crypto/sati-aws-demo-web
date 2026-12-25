# Phase 1 Design Notes — Warm Editorial Edition

## Design decision
The previous dark cinematic appearance was intentionally replaced to give Harshita's AWS Club SATI website a separate visual identity from the other AWS Club site.

## Direction
Warm editorial technology: ivory paper surfaces, deep ink typography, AWS amber highlights, muted sage secondary accents, white cards, editorial spacing and contained imagery.

## What remains
- Four separate HTML pages.
- Floating rounded navigation.
- Shared CSS and JavaScript.
- Original supplied GLB asset, now treated as a supporting visual.
- Searchable/filterable Resources library.
- Accurate empty states for unconfirmed Events and Contact information.

## What changed
- Entire colour system and background treatment.
- Sora/Inter typography.
- Home hero copy and styling.
- White navigation and fine borders instead of dark glass/glow.
- Clean card surfaces, soft shadows and restrained motion.
- Contact page uses one deep-ink panel as a deliberate contrast, not as the global theme.


# Phase 2 Update — Events Journal

## What changed
- Rebuilt `events.html` as an editorial event journal while preserving the shared warm identity and site navigation.
- Added a custom illustrated journal-panel hero, page index, upcoming-events panel, event-format cards, past-event archive and learning call-to-action.
- Added responsive layouts for tablet and mobile.
- Added `js/events.js` to render event cards from verified data and filter past events by category.
- Kept upcoming and past event arrays empty because no confirmed event details, dates, photographs or registration links have been provided.

## Adding official events
Edit the `events` object near the top of `js/events.js`. Use the example object comments in that file as the schema. For upcoming events, supply a date and optional dateISO, time, venue, description, image and registrationUrl. For past events, supply the title, category, date or year, description and an image when available. Do not invent details.
