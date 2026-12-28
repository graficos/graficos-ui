# @graficos/g-pattern-edges

Hatched diagonal-stripe frame edges from the graficos.net hero panels.

## Install

```bash
pnpm add @graficos/g-pattern-edges @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-pattern-edges/style.css'
import { GPatternEdges } from '@graficos/g-pattern-edges'
```

## Usage

The component is absolutely positioned, so give its parent `position: relative`.

```vue
<div class="relative p-12">
  <GPatternEdges thickness="1.5em" class="opacity-20" />
  <h2>Content</h2>
</div>

<!-- Single top strip, as on the nuxt-comments landing page -->
<div class="relative h-2 overflow-hidden opacity-30">
  <GPatternEdges :sides="['top']" thickness="100%" />
</div>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `thickness` | `string` | `'12px'` | Width/height of each edge bar. |
| `sides` | `('top' \| 'right' \| 'bottom' \| 'left')[]` | all four | Edges to render. |

The root element is `aria-hidden` and `pointer-events: none`. Edges use
`background-attachment: fixed` by default; set `--g-pattern-edges-attachment: scroll` to
anchor the stripes to the element instead (as on the nuxt-comments landing page).

The source is in `packages/g-pattern-edges` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
