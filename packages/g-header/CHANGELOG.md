# @graficos/g-header

## 0.2.2

### Patch Changes

- 245bc0a: Show the avatar border on images only (fallbacks are borderless on graficos.net) and restore the staggered mobile menu reveal.

## 0.2.1

### Patch Changes

- 9634e7c: Match the remaining graficos.net layout details: theme switcher order (dark, light, system), header link alignment and logo hit area, breadcrumb list resets against prose lists, footer group spacing and desktop padding.

## 0.2.0

### Minor Changes

- 4ec31d8: Align the component styles and APIs with the graficos.net production UI ahead of the full site migration:
  
  - Add `linkComponent` routing adapters to header, footer, breadcrumb, button and tag links; add `mobileLinks` and `actions` slot `close` to the header.
  - Support component roots in `GCard` (`as`) and explicit avatar font sizing (`--g-avatar-font-size`).
  - Match graficos.net spacing, colours, underlines, dark-mode weights, section title divider, full footer grid, header breakpoints and page-layout container widths.
  - Put component rules in `@layer components` so consumer utilities can override them, keeping tokens unlayered.

### Patch Changes

- Updated dependencies [4ec31d8]
  - @graficos/g-logo@0.2.0
  - @graficos/g-theme@0.2.0

## 0.1.0

### Minor Changes

- 1ab5361: Initial release of the graficos.net design system packages (foundations, atoms, blocks and templates).

### Patch Changes

- Updated dependencies [1ab5361]
  - @graficos/g-theme@0.1.0
  - @graficos/g-logo@0.1.0
