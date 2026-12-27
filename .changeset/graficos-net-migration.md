---
"@graficos/g-avatar": minor
"@graficos/g-breadcrumb": minor
"@graficos/g-button": minor
"@graficos/g-card": minor
"@graficos/g-dashed-box": minor
"@graficos/g-docs-layout": minor
"@graficos/g-external-link": minor
"@graficos/g-footer": minor
"@graficos/g-header": minor
"@graficos/g-hero": minor
"@graficos/g-logo": minor
"@graficos/g-page-layout": minor
"@graficos/g-pattern-edges": minor
"@graficos/g-section-title": minor
"@graficos/g-tag": minor
"@graficos/g-theme": minor
"@graficos/g-theme-switcher": minor
"@graficos/g-time": minor
---

Align the component styles and APIs with the graficos.net production UI ahead of the full site migration:

- Add `linkComponent` routing adapters to header, footer, breadcrumb, button and tag links; add `mobileLinks` and `actions` slot `close` to the header.
- Support component roots in `GCard` (`as`) and explicit avatar font sizing (`--g-avatar-font-size`).
- Match graficos.net spacing, colours, underlines, dark-mode weights, section title divider, full footer grid, header breakpoints and page-layout container widths.
- Put component rules in `@layer components` so consumer utilities can override them, keeping tokens unlayered.
