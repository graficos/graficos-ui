# @graficos/g-theme-switcher

Light / system / dark toggle for dark headers and footers. It toggles the `dark` class
on `<html>`, persists the choice in `localStorage` (`g-color-mode`) and animates the
change with the View Transitions API when available.

## Install

```bash
pnpm add @graficos/g-theme-switcher @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-theme-switcher/style.css'
import { GThemeSwitcher } from '@graficos/g-theme-switcher'
```

## Usage

```vue
<header class="bg-blue-graphite dark:bg-corbeau">
  <GThemeSwitcher />
</header>
```

Every instance shares the same state, so a header and a footer switcher stay in sync.

### Controlled preference

Pass `preference` and listen to `update:preference` to bind the switcher to a host
color-mode store (for example `@nuxtjs/color-mode` in a Nuxt UI/Docus app). Controlled
switchers do not read or write `g-color-mode` and leave the `dark` class to the host.

```vue
<script setup lang="ts">
const colorMode = useColorMode()
</script>

<template>
  <GThemeSwitcher
    :preference="colorMode.preference"
    @update:preference="colorMode.preference = $event"
  />
</template>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `preference` | `'light' \| 'dark' \| 'system'` | — | Optional controlled mode. Omit for the built-in state. |

| Event | Payload | Description |
| --- | --- | --- |
| `update:preference` | `'light' \| 'dark' \| 'system'` | Fired when a mode button is clicked in controlled mode. |

## Composable

```ts
import { useColorMode } from '@graficos/g-theme-switcher'

const { preference, resolved, setPreference } = useColorMode()
```

| Value | Type | Description |
| --- | --- | --- |
| `preference` | `Readonly<Ref<'light' \| 'dark' \| 'system'>>` | Stored choice, defaults to `system`. |
| `resolved` | `Readonly<Ref<'light' \| 'dark'>>` | Effective mode after resolving `system`. |
| `setPreference(mode)` | `(mode: ColorMode) => void` | Updates the choice, storage and `<html>` class. |

Pass `useColorMode({ init: false })` to read the shared state without initialising storage or
applying the `dark` class (used by controlled switchers).

## SSR

The component reads `localStorage` after mount, so server and client markup match. To
avoid a light flash on dark-mode page loads, set the initial class with a small inline
script in your document head, for example adding `dark` when the stored value is `dark`
or when it is unset and `prefers-color-scheme: dark` matches.

The source is in `packages/g-theme-switcher` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
