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
