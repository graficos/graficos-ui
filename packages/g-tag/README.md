# @graficos/g-tag

Monospace outline tag (topics, tag cloud) and solid orange category badge.

## Install

```bash
pnpm add @graficos/g-tag @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-tag/style.css'
import { GTag } from '@graficos/g-tag'
```

## Usage

```vue
<GTag href="/topics/nuxt">Nuxt</GTag>
<GTag variant="solid">Collection</GTag>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'outline' \| 'solid'` | `'outline'` | Outline tag or uppercase solid category badge. |
| `href` | `string` | — | Renders a link instead of a `<span>`. |
| `linkComponent` | `string \| Component` | `'a'` | Component used when `href` is set (for example `NuxtLink`; it must accept `href`). |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Tag label. |

The source is in `packages/g-tag` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
