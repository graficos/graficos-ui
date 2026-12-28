# @graficos/g-hero

## 0.2.1

### Patch Changes

- cb7e379: Support the nuxt-comments docs migration to the g-* design system:
  
  - `GDocsLayout`: adopt the docs layout geometry (content max-width 900px/1172px, article padding, sidebar/aside spacing), render `mobile-actions` in the collapsed tray, and align the mobile header/menu button with the docs header.
  - `GThemeSwitcher`: allow a controlled `preference` prop with `update:preference` (and `useColorMode({ init: false })`) for binding to a host color-mode store.
  - `GDashedBox`: accept a component in `as` (for example `NuxtLink`) and add `--g-dashed-box-bg` / `--g-dashed-box-bg-dark` fill hooks.
  - `GPatternEdges`: add the `--g-pattern-edges-attachment` hook (default fixed).
  - `GHero`, `GButton`, `GFooter`: match the nuxt-comments landing typography, dashed button corners and compact footer metrics.
- Updated dependencies [cb7e379]
  - @graficos/g-dashed-box@0.3.0
  - @graficos/g-pattern-edges@0.3.0

## 0.2.0

### Minor Changes

- 4ec31d8: Align the component styles and APIs with the graficos.net production UI ahead of the full site migration:
  
  - Add `linkComponent` routing adapters to header, footer, breadcrumb, button and tag links; add `mobileLinks` and `actions` slot `close` to the header.
  - Support component roots in `GCard` (`as`) and explicit avatar font sizing (`--g-avatar-font-size`).
  - Match graficos.net spacing, colours, underlines, dark-mode weights, section title divider, full footer grid, header breakpoints and page-layout container widths.
  - Put component rules in `@layer components` so consumer utilities can override them, keeping tokens unlayered.

### Patch Changes

- Updated dependencies [4ec31d8]
  - @graficos/g-dashed-box@0.2.0
  - @graficos/g-pattern-edges@0.2.0
  - @graficos/g-theme@0.2.0

## 0.1.0

### Minor Changes

- 1ab5361: Initial release of the graficos.net design system packages (foundations, atoms, blocks and templates).

### Patch Changes

- Updated dependencies [1ab5361]
  - @graficos/g-theme@0.1.0
  - @graficos/g-dashed-box@0.1.0
  - @graficos/g-pattern-edges@0.1.0
