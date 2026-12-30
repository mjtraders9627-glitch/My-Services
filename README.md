# Celestia — Palmistry & Astrology

A responsive, multi-page static website built with plain HTML, CSS and vanilla JavaScript. No build step, framework, backend or package installation is required.

## Run and test in VS Code

1. Open this folder in VS Code (`File` → `Open Folder…`).
2. Open `index.html` and choose **Open with Live Server** if you have the Live Server extension. Alternatively, open `index.html` directly in a browser; the site does not require a local server.
3. Use the navigation to visit the pages. Test the mobile menu by narrowing the browser window.
4. On the booking and contact pages, submit an empty form to see validation. Complete the required fields to open an email draft in your default mail app. The draft is not sent automatically.
5. Check browser developer tools for missing assets or JavaScript errors. The photographs and optional web fonts are loaded from external services, so an internet connection is needed for those assets.

## Publish with GitHub Pages

1. Create a GitHub repository and upload or push the contents of this folder to its root.
2. In the repository, open **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your publishing branch (usually `main`) and the `/(root)` folder, then save.
4. Wait for the Pages deployment to finish. Open the published URL shown in the Pages settings.

All page links are relative, so publishing at the root of a GitHub Pages site or in a project subfolder works without a build configuration.

## Before publishing for real

- Replace `hello@example.com` in the forms and page content with an address you control. The forms prepare email drafts through the visitor's email application; they do not submit data to a server.
- Replace the sample WhatsApp number (`15551234567`) in the `wa.me` links with your number in international digits-only format.
- The client stories are clearly marked illustrative placeholders. Replace them with genuine feedback only after getting permission.
- Review the reading descriptions and disclaimers for your practice and jurisdiction. Readings are framed as personal reflection and entertainment, not guaranteed predictions or professional advice.
- Remote Unsplash images and Google Fonts need an internet connection. Replace their URLs with appropriately licensed, locally hosted assets if required.

## Project files

- `index.html` — homepage
- `about.html`, `services.html`, `palm-reading.html`, `astrology-reading.html`, `book-appointment.html`, `testimonials.html`, `contact.html` — dedicated pages
- `style.css` — shared visual design and responsive layouts
- `script.js` — mobile navigation, form validation, and email-draft interactions
- `AGENTS.md` and `.github/copilot-instructions.md` — project-specific contributor and AI assistant guidance
