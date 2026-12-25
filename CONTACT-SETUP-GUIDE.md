# Contact Form Setup Guide

The Contact page is designed to work without inventing an official club inbox or social profile. Until an official destination is confirmed, the form validates the visitor's message and offers a copy-to-clipboard fallback. It does not claim that a message has been delivered.

## Option A — Connect a form endpoint (recommended for direct submissions)

1. The club should choose and own an approved form service account (for example, Formspree) and review its privacy and retention terms.
2. Create a form endpoint in that account and verify the destination inbox.
3. Open `js/contact.js`.
4. Set `CONTACT_FORM_ENDPOINT` to the exact HTTPS endpoint supplied by the service.
5. Keep `CONTACT_EMAIL` blank unless you also want the email-app fallback available.
6. Test a message and confirm that it arrives in the official inbox before publishing.

The page will show a success message only after the endpoint returns a successful HTTP response. This confirms the service accepted the submission; the club should still verify receipt in its inbox.

## Option B — Open the visitor's email application

1. Confirm the official AWS Club SATI email address with the club.
2. Open `js/contact.js`.
3. Set `CONTACT_EMAIL` to that verified address, for example `club@example.edu` (replace this example; do not publish it as-is).
4. Leave `CONTACT_FORM_ENDPOINT` blank.

Submitting the form opens the visitor's default email application with a prepared draft. The visitor still needs to review and press Send. A static website cannot send email by itself.

## Until the club confirms the destination

Leave both configuration values as empty strings. The form will copy the prepared message and explain that it has not been delivered. Visitors can also use the **Copy message instead** button.

## Privacy and safety checklist

- Only use a club-controlled and verified destination.
- Do not put passwords, API secrets or private tokens in browser JavaScript.
- Do not collect information the club does not need.
- Publish a short privacy notice before collecting real submissions.
- Test validation, delivery, error handling and mobile layout before deployment.
