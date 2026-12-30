# Project instructions

## Project overview

Celestia is a static, multi-page palmistry and astrology website intended to publish directly with GitHub Pages. It uses HTML, CSS and vanilla JavaScript only. There is no package manager, bundler, framework, backend, or build step.

## Source of truth

- `index.html` is the homepage.
- Each additional page has its own HTML file at the project root: `about.html`, `services.html`, `palm-reading.html`, `astrology-reading.html`, `book-appointment.html`, `testimonials.html`, and `contact.html`.
- `style.css` is the shared stylesheet; `script.js` is the shared browser script.
- `README.md` contains local testing and GitHub Pages publishing instructions.
- Keep project guidance in this file and `.github/copilot-instructions.md`.

## Editing requirements

- Keep all site code in separate, readable HTML, CSS, and JavaScript files. Do not introduce a framework, library, package dependency, build tool or backend.
- Preserve the shared brand, navigation, footer, color palette, typography and responsive conventions across pages.
- Use relative links for pages and local assets so the website works from a GitHub Pages project subpath. Check all internal links whenever a page or destination is renamed.
- Every page must have a unique, descriptive `<title>`, a useful description meta tag, viewport metadata, a skip link, semantic landmarks, and the shared navigation and footer.
- Keep interactive controls keyboard accessible, labeled, and appropriately described to assistive technology. Preserve visible focus styles and reduced-motion support.
- Prefer semantic HTML, small focused JavaScript functions, and CSS custom properties. Avoid inline event handlers and duplicated behavioral logic.
- Do not claim that palmistry or astrology scientifically establishes facts or guarantees outcomes. Do not present readings as medical, legal, financial, or other professional advice.
- Keep the reminder that sessions are for personal reflection and entertainment and do not guarantee predictions. Maintain the consent statement on booking forms.
- Never imply that a static form transmits, stores, or confirms a booking. Current forms validate locally and construct a `mailto:` draft; visitors must review and send it themselves.
- Treat the email and WhatsApp values as demo placeholders. Do not replace them with a real contact unless the site owner supplies one.
- Testimonials are sample placeholders. Do not represent them as genuine client statements; request permission before publishing real testimonials.
- Use external image/font URLs only as optional visual assets; keep layout readable when those requests fail and document externally hosted assets.

## Verification

There is no build or test runner. At minimum:

1. Open `index.html` directly in a browser or use VS Code Live Server.
2. Navigate every page and check internal links.
3. Test the collapsible navigation at mobile widths and verify its `aria-expanded` state.
4. Try booking and contact forms with missing and valid values. Confirm invalid forms do not open an email draft; valid forms open a draft, not submit automatically.
5. Check the browser console and confirm layouts remain usable on narrow screens.

Update `README.md` when local testing, contact configuration, or publishing behavior changes.
