# Cloudflare Pages routing fix

The earlier Phase 5 package included `_redirects` rules that redirected `/events` to `/events.html`, `/resources` to `/resources.html`, and `/contact` to `/contact.html`.

Cloudflare Pages already provides automatic clean-URL behavior for HTML files. Combining the reverse redirects with that behavior can create a redirect loop.

This corrected package removes `_redirects` entirely. Keep `index.html`, `events.html`, `resources.html`, and `contact.html` at the top level of the deployed output directory. Keep `css/`, `js/`, and `assets/` at that same level.

## Redeploy

1. Extract this ZIP.
2. Confirm `index.html`, `events.html`, `resources.html`, and `contact.html` are visible directly in the extracted project root (not inside another nested folder).
3. Create a new Cloudflare Pages deployment using the contents of this corrected project folder or its ZIP.
4. Test `/`, `/events`, `/resources`, and `/contact` on the deployed domain.

For a Git-integrated Pages project, commit and push the corrected files instead of using dashboard drag-and-drop.
