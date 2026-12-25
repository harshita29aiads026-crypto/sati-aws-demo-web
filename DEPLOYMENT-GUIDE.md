# AWS Club SATI — Deployment Guide

This is a plain static HTML/CSS/JavaScript website. It has no npm dependencies and no build step.

## Before deployment

1. Run the site locally using VS Code Live Server or `python -m http.server 8000`.
2. Test Home, Events, Resources and Contact at desktop and mobile widths.
3. Confirm the official event content, club contact inbox, social links and form destination before publishing them. The project intentionally does not invent these details.
4. Keep the GLB model at `assets/models/aws-logo.glb` and preserve the top-level `index.html`.
5. Do not deploy this package over another person's existing Pages project without their permission. Create a project in an account you own or are authorized to use.

## Cloudflare Pages — quick Direct Upload

Use this option when you want to upload the ready-made project folder or ZIP manually.

1. Sign in to the Cloudflare dashboard and open **Workers & Pages**.
2. Choose **Create application** and continue to **Pages**.
3. Choose **Get started** / **Drag and drop your files**.
4. Give the project a new name that you control.
5. Upload this project's ZIP or the extracted project folder, then deploy.
6. Open the generated `*.pages.dev` address and test all four pages, the GLB, filters and contact form state.

Important: Cloudflare's Direct Upload workflow cannot later be switched to Git integration on that same project. If you want automatic deployments from GitHub, choose Git integration when creating the project instead.

Official documentation:
- https://developers.cloudflare.com/pages/get-started/direct-upload/
- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/

## Cloudflare Pages — Git integration

Choose Git integration if you want every push to your selected production branch to trigger a deployment.

1. Push this project to a Git repository you own or are authorized to use.
2. In Cloudflare **Workers & Pages**, create a Pages application and connect that repository.
3. For this plain static site, use no framework build. If the setup screen requires a build command, Cloudflare's static HTML guide documents `exit 0`; use the repository root as the output directory because `index.html` is at the root.
4. Deploy, then test the generated production and preview URLs.

Official static HTML guide:
- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/

## Cloudflare-specific files included

- `_headers` applies baseline security headers to static assets. It deliberately does not add a restrictive Content Security Policy because the site loads Google Fonts and the model-viewer library from external origins; a CSP should only be added after testing every required origin.
- Cloudflare Pages automatically serves HTML pages at clean URLs (for example, `events.html` is available as `/events`). This package intentionally does not include a custom `_redirects` file, to avoid redirect loops.
- `robots.txt` allows normal crawling.
- `404.html` provides a branded not-found page.

## After you know the final public domain

1. Add a `sitemap.xml` containing absolute URLs on the final domain.
2. Add a canonical URL and absolute Open Graph image URL to each page's metadata if you create a social preview image.
3. Add the sitemap URL to `robots.txt`.
4. Recheck all metadata and social previews on the live domain.

A public domain is not hard-coded in this package because the final hosting address has not been confirmed.

## Contact form launch requirement

The contact form is still intentionally in safe fallback mode. Configure a verified club-owned inbox or approved form endpoint in `js/contact.js`, read `CONTACT-SETUP-GUIDE.md`, then submit a real test and confirm receipt before claiming the form is live. Never put private API secrets in client-side JavaScript.

## Final live-site smoke test

- [ ] `index.html` loads at the root URL.
- [ ] All four navigation links open the right pages.
- [ ] Short paths (`/events`, `/resources`, `/contact`) redirect correctly.
- [ ] The 404 page appears for an unknown path.
- [ ] Mobile menu opens, closes by link, closes with Escape and closes on outside click.
- [ ] Resource search, topic, difficulty, format and sorting controls work.
- [ ] Resource links open the official AWS destinations.
- [ ] Event archive filters and empty states work.
- [ ] Contact form validates, but does not claim delivery until configured.
- [ ] 3D model loads on a network connection; fallback is visible if the model viewer cannot load.
- [ ] Test at 320px, 375px, 768px, 1024px and desktop widths.
- [ ] Keyboard navigation, visible focus outlines and reduced-motion settings are checked.
