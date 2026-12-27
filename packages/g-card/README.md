# @graficos/g-card

Bordered content surface used for blog cards, collection cards and panels.

## Install

```bash
pnpm add @graficos/g-card @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-card/style.css'
import { GCard } from '@graficos/g-card'
```

## Usage

```vue
<GCard>
  <h2>Article title</h2>
  <p>Short extract.</p>
</GCard>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `'article'` | Element or component rendered as the card root (for example `NuxtLink`). |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Card content. |

The source is in `packages/g-card` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
