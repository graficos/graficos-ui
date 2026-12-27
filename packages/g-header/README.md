# @graficos/g-header

Site header block (navbar): dark graficos.net bar with the brand logo, navigation
links, an `actions` slot and a full-screen burger menu below 640px.

## Install

```bash
pnpm add @graficos/g-header @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-header/style.css'
import { GHeader } from '@graficos/g-header'
```

`@graficos/g-logo` is a dependency, so the header also bundles the logo styles.

## Usage

```vue
<script setup lang="ts">
import { GHeader } from '@graficos/g-header'
import { GThemeSwitcher } from '@graficos/g-theme-switcher'

const links = [
  { label: 'Blog', href: '/blog', active: true },
  { label: 'Collections', href: '/collections' },
  { label: 'GitHub', href: 'https://github.com/graficos', external: true },
]
</script>

<template>
  <GHeader :links="links">
    <template #actions>
      <GThemeSwitcher />
    </template>
  </GHeader>
</template>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `links` | `{ label: string; href: string; title?: string; active?: boolean; external?: boolean }[]` | `[]` | Desktop navigation links. |
| `mobileLinks` | `HeaderLink[]` | `links` | Mobile menu items when they differ from the desktop links. |
| `sticky` | `boolean` | `true` | Keeps the bar sticky at the top of the viewport. |
| `linkComponent` | `string \| Component` | `'a'` | Component used for internal links (for example `NuxtLink`; it must accept `href`). |

## Slots

| Slot | Description |
| --- | --- |
| `brand` | Replaces the default logo link to `/`. |
| `actions` | Right-side content (theme switcher, socials, ...). Rendered in the desktop bar and in the mobile menu; instances share state. Receives `close`, a function that closes the mobile menu. |

## Notes

- Links render as `<a>` by default; pass a `linkComponent` (for example `NuxtLink`) for client-side routing and `active: true` for the current page.
- External links get `target="_blank"` and `rel="noopener noreferrer"`.
- The mobile menu closes on link click or Escape, locks body scroll and focuses the menu.
- The header is always dark (blue-graphite in light mode, corbeau in dark mode).

The source is in `packages/g-header` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
