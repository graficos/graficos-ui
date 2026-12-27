# @graficos/g-avatar

Circular avatar showing a profile image, falling back to the first initial of `name`.

## Install

```bash
pnpm add @graficos/g-avatar @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-avatar/style.css'
import { GAvatar } from '@graficos/g-avatar'
```

## Usage

```vue
<GAvatar src="/avatar.jpg" alt="Paul Melero" name="Paul Melero" />
<GAvatar name="Mara" />
```

Size defaults to `2rem`; override it with the `--g-avatar-size` custom property. The initial font-size scales with the size; override it with `--g-avatar-font-size`:

```vue
<GAvatar name="Mara" style="--g-avatar-size: 1.75rem" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — | Image URL. When omitted, renders the initial. |
| `alt` | `string` | `''` | Image alternative text. |
| `name` | `string` | — | Name used for the initial fallback (`?` when empty). |

The source is in `packages/g-avatar` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
