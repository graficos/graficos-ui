# @graficos/g-section-title

Dashed section title block with an optional subtitle and a hatched pattern footer.
Extracted from graficos.net's `TheTitle` component.

## Install

```bash
pnpm add @graficos/g-section-title @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-section-title/style.css'
import { GSectionTitle } from '@graficos/g-section-title'
```

`@graficos/g-dashed-box` is a dependency; its styles are bundled into
`@graficos/g-section-title/style.css`.

## Usage

```vue
<GSectionTitle title="GRAFICOZZ" subtitle="Curated news in web development." />

<GSectionTitle>
  <p class="eyebrow">Topic</p>
  <h1>Design systems</h1>
  <template #subtitle>
    <p>Everything tagged with design systems.</p>
  </template>
</GSectionTitle>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Default heading when the default slot is empty. |
| `subtitle` | `string` | — | Default subtitle text when the `subtitle` slot is empty. |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Custom heading markup (eyebrow, icon, `h1`/`h2`, ...). |
| `subtitle` | Custom subtitle markup. |

The hatched pattern uses a per-instance SVG pattern id, so multiple section titles can
render on the same page.

The source is in `packages/g-section-title` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
