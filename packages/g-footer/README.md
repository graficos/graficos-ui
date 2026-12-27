# @graficos/g-footer

Dark site footer in two variants: `compact` (single row brand + links, as on the
nuxt-comments docs) and `full` (media, brand + actions, titled link columns, as on
graficos.net).

## Install

```bash
pnpm add @graficos/g-footer @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-footer/style.css'
import { GFooter } from '@graficos/g-footer'
```

## Usage

```vue
<!-- Compact -->
<GFooter
  name="Paul Melero"
  tagline="human | engineer"
  :links="[
    { label: 'graficos.net', href: 'https://graficos.net' },
    { label: 'GitHub', href: 'https://github.com/graficos/nuxt-comments' },
  ]"
/>

<!-- Full -->
<GFooter
  variant="full"
  name="Paul Melero"
  tagline="human | engineer"
  :groups="[
    { title: 'Navigation', links: [{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }] },
    { title: 'Sharing', links: [{ label: 'Blog', href: '/blog' }, { label: 'Collections', href: '/collections' }] },
  ]"
>
  <template #media><!-- sticker / decorative mark --></template>
  <template #actions><!-- social icons, theme switcher --></template>
</GFooter>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'compact' \| 'full'` | `'compact'` | Single-row footer or three-column footer. |
| `name` | `string` | — | Brand name in the default brand slot. |
| `tagline` | `string` | — | Second line under the name. |
| `links` | `{ label: string; href: string; external?: boolean }[]` | `[]` | Compact variant link row. |
| `groups` | `{ title: string; links: FooterLink[] }[]` | `[]` | Full variant titled link columns. |
| `linkComponent` | `string \| Component` | `'a'` | Component used for links (for example `NuxtLink`; it must accept `href`). |

## Slots

| Slot | Description |
| --- | --- |
| `brand` | Replaces the default name/tagline block in both variants. |
| `actions` | Under the brand block (for example `GThemeSwitcher` or social links). |
| `media` | Full variant only: left column for a sticker or logo. |

## Notes

- The footer inherits the same dark bar colours as the header in both themes.
- Links render as `<a>` by default with `external` support (`target="_blank"` +
  `rel="noopener noreferrer"`); pass a `linkComponent` for client-side routing.

The source is in `packages/g-footer` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
