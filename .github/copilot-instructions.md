# Copilot instructions for Celestia

## Scope and stack

- This repository is a direct-publish GitHub Pages site. Use only standards-based HTML, CSS and vanilla JavaScript.
- Do not add frameworks, third-party JavaScript libraries, package manifests, build pipelines, server endpoints, or dependencies.
- Keep pages at the repository root and keep shared behavior and styles in `script.js` and `style.css`.
- Read `AGENTS.md` for the fuller project overview, editing requirements and manual verification checklist.

## Site structure

- `index.html`: home
- `about.html`: studio and approach
- `services.html`: service overview
- `palm-reading.html`: palmistry information
- `astrology-reading.html`: astrology information
- `book-appointment.html`: appointment request form
- `testimonials.html`: illustrative sample stories
- `contact.html`: contact form and contact methods

When adding or changing pages, preserve the shared navigation, footer, responsive brand system, skip link, landmarks, descriptive metadata and relative internal URLs. The active navigation link should identify the current page. Page URLs must continue to work from a GitHub Pages project subdirectory.

## Interaction and privacy

- `script.js` handles the mobile menu, dynamic footer year, local booking-date minimum, service preselection from the URL, client-side form validation, and email-draft composition.
- The forms are deliberately backend-free. Do not describe a `mailto:` draft as sent, submitted, stored, or confirmed. Keep the visitor in control of reviewing and sending their email.
- Keep validation accessible: connect errors to their fields or form status, show invalid state, focus the first invalid input, and retain native constraints.
- Avoid collecting unnecessary personal information. Do not store form contents in browser storage, logs, analytics or a remote service.
- Demo email and WhatsApp values must remain visibly identifiable placeholders until the site owner provides production details.

## Content and trust

- Palmistry and astrology content is reflective and symbolic. Never describe a reading as a certain prediction, scientific diagnosis, or guaranteed account of someone's past, present or future.
- Keep clear disclaimers that readings are for personal reflection and entertainment, not guaranteed predictions or professional advice.
- Do not state or imply that sample testimonials are genuine. Preserve their placeholder notice unless the owner supplies real, permissioned testimonials.
- Keep external images/fonts optional for layout and clearly note remote asset requirements in `README.md`.

## Design and verification

- Follow the existing navy/black/purple/gold palette, typography, spacing, responsive breakpoints, keyboard focus treatment and reduced-motion rules.
- Use semantic elements and descriptive alternative text for meaningful images. Decorative imagery should not create redundant screen-reader output.
- Do not introduce horizontal overflow at phone widths or hide required content on small screens.
- No build tools or test runner are configured. Follow the manual verification checklist in `AGENTS.md` after changes; check all page links, mobile navigation, validation errors and the email-draft-only behavior.
- Update `README.md` and `AGENTS.md` when project structure or test/publishing instructions materially change.
