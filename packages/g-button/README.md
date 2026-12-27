# @graficos/g-button

Pill button in solid (primary action) and dashed (secondary) variants.

## Install

```bash
pnpm add @graficos/g-button @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-button/style.css'
import { GButton } from '@graficos/g-button'
```

## Usage

```vue
<GButton>Read the docs</GButton>
<GButton variant="dashed" size="sm">Server API</GButton>
<GButton href="https://graficos.net" target="_blank">Visit</GButton>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'solid' \| 'dashed'` | `'solid'` | Solid orange action or dashed secondary action. |
| `size` | `'sm' \| 'md'` | `'md'` | Padding and text size. |
| `href` | `string` | — | Renders an `<a>` instead of a `<button>`. For SPA routing wrap with your router link or use `href`. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type (ignored when `href` is set). |
| `disabled` | `boolean` | `false` | Disables the button; sets `aria-disabled` and removes tab focus on links. |

## Slots

| Slot | Description |
| --- | --- |
| `default` | Button label. |

The source is in `packages/g-button` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
