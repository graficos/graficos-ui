# @graficos/g-external-link

External link that always opens in a new tab with `rel="me noopener noreferrer"`,
an optional open-in-new icon and an automatic `PDF` marker for `.pdf` URLs.

## Install

```bash
pnpm add @graficos/g-external-link @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-external-link/style.css'
import { GExternalLink } from '@graficos/g-external-link'
```

## Usage

```vue
<GExternalLink href="https://github.com/graficos">GitHub</GExternalLink>
<GExternalLink href="https://example.com" has-icon>Example</GExternalLink>
<GExternalLink href="/files/report.pdf">Annual report</GExternalLink>
```

The lineage icon is decorative; add a visually hidden “(opens in a new tab)” note in
the slot when the extra context matters.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — (required) | Destination URL. |
| `hasIcon` | `boolean` | `false` | Appends the open-in-new icon. |

## Attributes

`target="_blank"` and `rel` are always set. Any `rel` tokens you pass are merged with
`me noopener noreferrer`. `title` defaults to the `href` when omitted.

The source is in `packages/g-external-link` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
