# @graficos/g-page-layout

Page layout template: header, main and footer slots in a full-height flex column.
Extracted from graficos.net's default layout (`contained`) and post layout.

## Install

```bash
pnpm add @graficos/g-page-layout @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-page-layout/style.css'
import { GPageLayout } from '@graficos/g-page-layout'
```

## Usage

```vue
<GPageLayout>
  <template #header>
    <GHeader :links="links" />
  </template>

  <h1>Page content</h1>

  <template #footer>
    <GFooter name="Paul Melero" tagline="human | engineer" :links="footerLinks" />
  </template>
</GPageLayout>
```

Use `container="full"` for full-bleed pages such as the graficos.net home page; `contained`
uses graficos.net's container breakpoints (up to `96rem`) and adds `2.5rem`/`6rem` vertical padding.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container` | `'contained' \| 'full'` | `'contained'` | Centers and pads the main content or lets it span the full width. |

## Slots

| Slot | Description |
| --- | --- |
| `header` | Rendered before `<main>` (use `GHeader`, which is sticky by default). |
| `default` | Main content inside `<main>`. |
| `footer` | Rendered after `<main>` (use `GFooter`). |

The slot wrappers are plain `div`s, so the landmarks come from `GHeader`'s `<header>` and
`GFooter`'s `<footer>` rather than nested landmarks.

The source is in `packages/g-page-layout` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
