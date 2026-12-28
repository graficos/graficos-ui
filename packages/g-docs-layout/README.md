# @graficos/g-docs-layout

Documentation layout template: sticky left sidebar, article column and right aside
(TOC) at 1280px+. On mobile the sidebar becomes a drawer opened from a sticky top bar.
Extracted from the nuxt-comments docs layout.

## Install

```bash
pnpm add @graficos/g-docs-layout @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-docs-layout/style.css'
import { GDocsLayout } from '@graficos/g-docs-layout'
```

## Usage

```vue
<GDocsLayout>
  <template #brand>
    <a href="/">nuxt-comments</a>
  </template>
  <template #sidebar-top>
    <button type="button">Search</button>
  </template>
  <template #sidebar>
    <nav>
      <ul>
        <li><a href="/docs" aria-current="page">Introduction</a></li>
        <li><a href="/docs/configuration">Configuration</a></li>
      </ul>
    </nav>
  </template>
  <template #sidebar-footer>
    <!-- GitHub link, theme toggle -->
  </template>
  <template #mobile-actions>
    <button type="button" aria-label="Open search">Search</button>
  </template>

  <article>
    <h1>Introduction</h1>
    <p>...</p>
  </article>

  <template #aside>
    <nav aria-label="On this page">
      <a href="#usage">Usage</a>
    </nav>
  </template>
</GDocsLayout>
```

## Slots

| Slot | Description |
| --- | --- |
| `brand` | Brand/logo, rendered in the sidebar top row and the mobile header. |
| `sidebar-top` | Extra sidebar header content such as a search field. |
| `sidebar` | Navigation content. Plain anchors inside get default link/active styles. |
| `sidebar-footer` | Pinned to the bottom of the sidebar. |
| `mobile-actions` | Icons shown in the mobile top bar before the built-in menu button, and in the collapsed sidebar tray. |
| `default` | Article content. |
| `aside` | Right column (table of contents). Shown only at 1280px and wider. |

## Behaviour

- Desktop collapse button hides the sidebar and shows a floating expand button (fixed
  top-left). Escape expands a collapsed sidebar.
- Below 768px the sidebar is an off-canvas drawer opened from the mobile header; it closes
  on backdrop click, Escape, the close button, or clicking a sidebar link.
- Body scroll is locked while the mobile drawer is open.
- The content column is capped at `900px` between 768px and 1279px and `1172px` at
  1280px+; with an `aside`, the grid is `minmax(0, 1fr) 268px` at 1280px+. The article
  has `1rem` side padding below 768px, `1.5rem` at 768px+ and `2rem` at 1280px+;
  vertical spacing is left to the article content.
- Below 768px the `aside` renders above the article (like the TOC bar on the
  nuxt-comments docs).

## Notes

The nuxt-comments docs uses this template with Docus's content navigation, table of
contents and search controls in its slots.

The source is in `packages/g-docs-layout` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
