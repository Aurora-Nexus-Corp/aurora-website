# aurora-website

Static marketing website for **Aurora Nexus Corp.** (`www.auroranexus.ai`), hosted on GitHub Pages.

## Design System Integration

This site consumes the framework-agnostic CSS and JS layer from [`@aurora-nexus/aurora-nexus-design-system`](https://github.com/Aurora-Nexus-Corp/aurora-nexus-design-system) (`v1.0.0`):

- `vendor/aurora/aurora.min.css` — compiled from `dist/css/aurora.min.css`
- `vendor/aurora/aurora.min.js` — compiled from `dist/js/aurora.min.js`
- `css/styles.css` — marketing-specific layout layer referencing only design system CSS custom properties (`rgb(var(--color-*))`, `var(--spacing-*)`, `var(--radius-*)`, etc.)

To update design system assets after a new release of `aurora-nexus-design-system`:

```bash
pnpm --dir ../aurora-nexus-design-system build
cp ../aurora-nexus-design-system/dist/css/aurora.min.css vendor/aurora/aurora.min.css
cp ../aurora-nexus-design-system/dist/js/aurora.min.js vendor/aurora/aurora.min.js
```

## Unlisted learning section

`learn/` is the Learn section. `learn/index.html` is the front door and lists topic areas; topics without content yet show as "Coming soon" cards. Section pages are `learn/access-control.html` and `learn/credentials-and-readers.html`; guide files stay flat in `learn/` so their URLs do not change when they move between sections.

`learn/identify-your-reader.html` filters reader models by shape, color, light, features, and words, and `learn/reader.html?id=<id>` shows one model. Data is in `js/tools/reader-catalog.js`: appearance fields are set only where a source supported them, and a missing field counts as "not confirmed" (shown as a possible match, never excluded). Each model links to one or more reader configurations in `credential-data.js` for what it reads and its security verdict. Readers are drawn by `js/tools/reader-art.js`; entries with a `photo` (a WebP in `assets/readers/<id>.webp`) show that product photo instead, credited on the detail page through `photoSource` (the page the image came from) and `photoCredit`. Readers without a confirmed photo of the exact model and branding keep the drawing.

OEM relationships are recorded on the rebranded reader as `oem: { madeBy, madeById, note }` (the real manufacturer, the catalog id of the original model, and the evidence), and on an original as `oem.soldAs` for brand names that have no entry of their own. The detail page shows the manufacturer and links rebrands and originals both ways, and search matches either name. Only record an OEM relationship that has a cited source, such as an FCC grantee code, a datasheet, or a manufacturer statement. Readers without model-specific compatibility data link to the general 125 kHz or 13.56 MHz configuration and list what the manufacturer publishes in `reads`.

Like the tool below, every page carries `noindex, nofollow` and nothing in the site navigation links to it yet. Pages use `css/learn.css`; diagrams are inline SVG styled with design tokens so they follow light and dark mode. Asset paths are relative (`../`) because the pages sit one folder down.

## Unlisted tools (prototypes)

- `credential-compatibility.html` - Credential & reader compatibility checker and migration planner. **Unlisted:** carries `noindex, nofollow` and is linked only from the unlisted `learn/` pages. To launch, remove the robots meta tag, then add nav/footer links. Keep internal status notes out of page copy; track review status in the data file only.
  - Data: `js/tools/credential-data.js` (technology-level only; no SKUs or pricing). Entries marked `draft` / `needs-sme` still need expert review.
  - Logic: `js/tools/credential-compat.js` (pure functions). UI: `js/tools/credential-tool-ui.js`. Styles: `css/tools.css`.
  - Tests: `node tests/credential-compat.test.js`
