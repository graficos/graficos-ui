---
"@graficos/g-button": patch
"@graficos/g-dashed-box": minor
"@graficos/g-docs-layout": minor
"@graficos/g-footer": patch
"@graficos/g-hero": patch
"@graficos/g-pattern-edges": minor
"@graficos/g-theme-switcher": minor
---

Support the nuxt-comments docs migration to the g-* design system:

- `GDocsLayout`: adopt the docs layout geometry (content max-width 900px/1172px, article padding, sidebar/aside spacing), render `mobile-actions` in the collapsed tray, and align the mobile header/menu button with the docs header.
- `GThemeSwitcher`: allow a controlled `preference` prop with `update:preference` (and `useColorMode({ init: false })`) for binding to a host color-mode store.
- `GDashedBox`: accept a component in `as` (for example `NuxtLink`) and add `--g-dashed-box-bg` / `--g-dashed-box-bg-dark` fill hooks.
- `GPatternEdges`: add the `--g-pattern-edges-attachment` hook (default fixed).
- `GHero`, `GButton`, `GFooter`: match the nuxt-comments landing typography, dashed button corners and compact footer metrics.
