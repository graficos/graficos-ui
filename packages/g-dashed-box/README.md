# @graficos/g-dashed-box

Dashed orange panel used for hero surfaces, callouts and section cards.

## Install

```bash
pnpm add @graficos/g-dashed-box @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-dashed-box/style.css'
import { GDashedBox } from '@graficos/g-dashed-box'
```

## Usage

```vue
<GDashedBox class="px-6 py-8">
  <h1>Threaded comments for Nuxt 4</h1>
</GDashedBox>

<GDashedBox as="a" href="/docs" class="block p-5">Read the docs</GDashedBox>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `'div'` | Element or component rendered as the box root. |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Box content. |

The source is in `packages/g-dashed-box` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
