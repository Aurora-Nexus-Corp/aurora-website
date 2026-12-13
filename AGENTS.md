# AGENTS.md

Guidance for coding agents working in this repository. It adds to any global agent rules on your machine and wins where the two conflict.

## What this is

The public marketing website for Aurora Nexus (www.auroranexus.ai). Aurora Nexus builds software for security integration businesses. Visitors are security integrators, their technicians, prospective beta users, and partners. The site describes the products, hosts legal and policy pages, takes contact requests, and holds unlisted learning pages and prototype tools about access control credentials and readers.

This repository is public. Every committed file is visible on GitHub and is also served on the live site (see Deployment).

## Tech stack

- Plain static HTML, CSS, and JavaScript. No framework, no bundler, no build step, no package.json, no dependencies to install.
- JavaScript is ES5-style browser script loaded with classic `<script>` tags (no modules, no transpiling). Keep it that way unless an architecture change is approved.
- Styling comes from the Aurora Nexus design system (`aurora-nexus-design-system` v1.0.0), vendored as compiled files in `vendor/aurora/`, plus site-specific CSS in `css/`.
- Fonts load from Google Fonts. The contact form posts to a third-party form service (see `contact.html` and `js/main.js`).
- Tests run on Node.js with the built-in `assert` module (no test framework). Verified with Node 26. Install Node with mise if needed (`mise use node@lts`).
- Hosting: GitHub Pages, legacy build from the root of `main`, custom domain in `CNAME`. `.nojekyll` disables Jekyll, so files are served as-is.

## Commands

There is nothing to install and nothing to build. Run everything from the repository root.

| Task | Command |
| --- | --- |
| Install | None required |
| Run locally | `python3 -m http.server 8000 --bind 127.0.0.1` then open http://localhost:8000/ |
| Test | `node tests/credential-compat.test.js` and `node tests/reader-catalog.test.js` (each exits non-zero on any failure) |
| Syntax check JS | `for f in js/*.js js/tools/*.js tests/*.js; do node --check "$f"; done` |
| Lint | None configured |
| Type-check | None configured (plain JavaScript) |
| Build | None (files are served as committed) |

Serve the site over HTTP rather than opening files directly, so relative paths, `localStorage`, and the contact form script behave as they do in production. Any static file server works; Python is used above because it needs no install.

## Folder structure

- `*.html` (root) - one file per page: `index.html`, product pages (`digital-security-planner.html`, `aurora-verify.html`, `nexus-erp.html`, `labs.html`, `beta-preview.html`), company pages (`about.html`, `contact.html`, `security.html`), and legal or policy pages (`privacy-policy.html`, `terms-of-service.html`, `beta-terms.html`, `subprocessors.html`, `workplace-policy.html`, `vaccine-policy.html`).
- `learn/` - unlisted Learn section. `learn/index.html` is the front door (topic cards, planned topics shown as coming soon); `access-control.html` and `credentials-and-readers.html` are section pages; guides sit flat in the folder; `identify-your-reader.html` and `reader.html?id=` are the reader identification tool. Pages sit one folder down, so asset paths use `../`.
- `credential-compatibility.html` - unlisted credential and reader compatibility checker and migration planner (prototype).
- `css/styles.css` - site layout layer. `css/learn.css` - learn pages. `css/tools.css` - prototype tools.
- `js/main.js` - shared behavior: mobile navigation, header, contact form submission.
- `js/tools/reader-catalog.js` - physical reader models for the identification tool (appearance fields only where sourced; missing means not confirmed; `oem` records the real manufacturer of rebranded readers, only with a cited source; `photo` points to `assets/readers/<id>.webp` and must carry `photoSource` and `photoCredit`). `js/tools/reader-art.js` - draws readers from catalog attributes. `js/tools/reader-identify-ui.js` - filter and detail page UI.
- `js/tools/credential-data.js` - compatibility data (technology level only). `js/tools/credential-compat.js` - pure logic, runs in the browser and in Node. `js/tools/credential-tool-ui.js` - DOM and UI for the tool.
- `tests/credential-compat.test.js` - data integrity and logic tests for the compatibility tool. `tests/reader-catalog.test.js` - integrity tests for the reader catalog.
- `vendor/aurora/` - compiled design system CSS and JS. Do not edit by hand.
- `assets/brand/` - logos and icons. `assets/dsp/` - product screenshots and lockups.
- `CNAME`, `.nojekyll`, `favicon.ico` - GitHub Pages configuration and site icon.

## Conventions and patterns

- No templating: the header, navigation, footer, and the inline theme script in `<head>` are copied into every page. A change to any of them must be made in all 27 HTML files (root and `learn/`). Search with `grep -l` to find every copy.
- Use design system tokens only in CSS, such as `rgb(var(--color-*))`, `var(--spacing-*)`, and `var(--radius-*)`. Do not hard-code colors, spacing, or fonts. Reuse design system component classes (prefixed `an-`) before writing new ones.
- Support light and dark mode. The theme is stored in `localStorage` under `aurora-theme`; inline SVG diagrams in `learn/` are styled with tokens so they follow the theme.
- Keep pages accessible: semantic landmarks, labelled form fields, ARIA on interactive widgets, keyboard support (the existing comboboxes and mobile menu are the pattern to follow).
- Compatibility tool code keeps a strict split: data in `credential-data.js`, pure functions in `credential-compat.js` (no DOM access, exports via `module.exports` in Node and `window.CredentialCompat` in the browser), UI in `credential-tool-ui.js`. Add or update tests in `tests/` when changing data or logic.
- Compatibility data stays technology level: no SKUs, no pricing. Entries marked `draft` or `needs-sme` still need expert review; track review status in the data file, never in page copy.
- Updating the design system: build the `aurora-nexus-design-system` repository and copy `dist/css/aurora.min.css` and `dist/js/aurora.min.js` into `vendor/aurora/` (exact commands are in `README.md`). Treat a design system version change as its own pull request.

## Known pitfalls

- Merging to `main` publishes to the live site within minutes. There is no staging environment and no CI check before deploy.
- Every file in the repository is publicly served, including `README.md`, `AGENTS.md`, `tests/`, and anything else committed. Never commit drafts, notes, or files that are not meant to be public.
- Unlisted pages (`learn/` and `credential-compatibility.html`, also `beta-preview.html`) carry `<meta name="robots" content="noindex, nofollow">` and are not linked from the main navigation. Do not remove the robots tag or add navigation links unless the launch has been approved.
- Pages in `learn/` use `../` relative paths. Copying markup between root pages and `learn/` pages without adjusting paths breaks styles and scripts.
- There is no linter, formatter, or CI. Run the test and syntax check commands above yourself before opening a pull request, and check changed pages in a browser in both light and dark mode and at mobile width.
- There is no `.gitignore`. Check `git status` before committing so stray files (such as editor files, screenshots, or `.DS_Store`) are not committed and published.

## Environment

No environment variables are required. The site has no server-side code, no API keys, and no build-time configuration. Nothing in this repository should ever need a secret.

## Where requirements and work live

- Product requirements live in Confluence.
- Engineering work is tracked in GitHub issues on this repository. Reference the issue in pull requests.

## Never do these

- Never push or commit directly to `main`, and never merge a pull request. `main` is protected and merging deploys to production.
- Never change `CNAME`, `.nojekyll`, the GitHub Pages settings, or DNS.
- Never commit secrets, credentials, tokens, `.env` files, or any private information. This repository and its site are public.
- Never add customer names, internal hostnames, internal process details, pricing, or unreleased product information to any file.
- Never change the contact form destination, legal or policy page wording, or customer-facing product claims without product approval.
- Never add a framework, build tool, package manager, analytics, or new third-party script without architecture approval.
- Never edit files in `vendor/aurora/` by hand.
