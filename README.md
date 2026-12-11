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

## Unlisted tools (prototypes)

- `credential-compatibility.html` - Credential & reader compatibility checker and migration planner. **Unlisted:** carries `noindex, nofollow` and is not linked from any page. To launch, remove the robots meta tag, then add nav/footer links. Keep internal status notes out of page copy; track review status in the data file only.
  - Data: `js/tools/credential-data.js` (technology-level only; no SKUs or pricing). Entries marked `draft` / `needs-sme` still need expert review.
  - Logic: `js/tools/credential-compat.js` (pure functions). UI: `js/tools/credential-tool-ui.js`. Styles: `css/tools.css`.
  - Tests: `node tests/credential-compat.test.js`
