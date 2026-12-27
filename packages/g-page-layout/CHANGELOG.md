# @graficos/g-page-layout

## 0.2.1

### Patch Changes

- 1c3d273: Make the header slot wrapper `display: contents` so a sticky `GHeader` sticks to the viewport as documented.

## 0.2.0

### Minor Changes

- 4ec31d8: Align the component styles and APIs with the graficos.net production UI ahead of the full site migration:
  
  - Add `linkComponent` routing adapters to header, footer, breadcrumb, button and tag links; add `mobileLinks` and `actions` slot `close` to the header.
  - Support component roots in `GCard` (`as`) and explicit avatar font sizing (`--g-avatar-font-size`).
  - Match graficos.net spacing, colours, underlines, dark-mode weights, section title divider, full footer grid, header breakpoints and page-layout container widths.
  - Put component rules in `@layer components` so consumer utilities can override them, keeping tokens unlayered.

### Patch Changes

- Updated dependencies [4ec31d8]
  - @graficos/g-theme@0.2.0

## 0.1.0

### Minor Changes

- 1ab5361: Initial release of the graficos.net design system packages (foundations, atoms, blocks and templates).

### Patch Changes

- Updated dependencies [1ab5361]
  - @graficos/g-theme@0.1.0
