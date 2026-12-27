# @graficos/g-time

Formats a date as a long `en-GB` date (for example `27 December 2026`) inside a
`<time datetime>` element.

## Install

```bash
pnpm add @graficos/g-time @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-time/style.css'
import { GTime } from '@graficos/g-time'
```

## Usage

```vue
<GTime date="2026-12-27" />
<GTime date="2026-12-27T10:00:00Z" locale="es-ES" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `date` | `string` | `''` | ISO date string. Empty or invalid values render nothing. |
| `locale` | `string` | `'en-GB'` | `Intl.DateTimeFormat` locale. |

The component has no visual styles; the `style.css` export only carries the theme tokens.

The source is in `packages/g-time` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
