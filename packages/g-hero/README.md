# @graficos/g-hero

Landing hero block: dashed title panel, optional top pattern strip, description,
actions and a visual slot. Extracted from the nuxt-comments docs landing page.

## Install

```bash
pnpm add @graficos/g-hero @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-hero/style.css'
import { GHero } from '@graficos/g-hero'
```

`@graficos/g-dashed-box` and `@graficos/g-pattern-edges` are dependencies; their styles
are bundled into `@graficos/g-hero/style.css`.

## Usage

```vue
<GHero
  eyebrow="@graficos/nuxt-comments"
  title="Threaded comments for Nuxt 4"
  description="Embeddable, unstyled comments backed by Cloudflare D1."
>
  <template #actions>
    <GButton href="/docs">Read the docs</GButton>
    <GButton href="/docs/api" variant="dashed">Server API</GButton>
  </template>
  <template #visual>
    <img src="/illustration.svg" alt="" />
  </template>
</GHero>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Small uppercase label above the title. |
| `title` | `string` | — | Default title inside the dashed panel (Montserrat 900 italic). |
| `description` | `string` | — | Mono paragraph below the panel. |
| `pattern` | `boolean` | `true` | Renders the 0.5rem hatched strip along the top edge. |

## Slots

| Slot | Description |
| --- | --- |
| `title` | Replaces the default title (the dashed panel stays). |
| `actions` | Button row below the description (use `GButton`). |
| `visual` | Right column; switches the layout to two columns at 1024px. |

The source is in `packages/g-hero` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
