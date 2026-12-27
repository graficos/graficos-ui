# @graficos/g-logo

The graficos.net wordmark as an inline SVG. It uses `currentColor`, so set the colour
with CSS (`color`) and the size with `height`/`width` or `font-size` (the default height
is `1.5em`).

## Install

```bash
pnpm add @graficos/g-logo @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-logo/style.css'
import { GLogo } from '@graficos/g-logo'
```

## Usage

```vue
<GLogo class="h-8 text-lush-aqua dark:text-often-orange" />
<GLogo label="graficos.net home" style="height: 96px" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'graficos.net'` | Accessible label and SVG `<title>`. |

The source is in `packages/g-logo` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
