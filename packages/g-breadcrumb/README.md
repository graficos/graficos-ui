# @graficos/g-breadcrumb

Monospace breadcrumb trail. The last item without `href` is marked `aria-current="page"`.

## Install

```bash
pnpm add @graficos/g-breadcrumb @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-breadcrumb/style.css'
import { GBreadcrumb } from '@graficos/g-breadcrumb'
```

## Usage

```vue
<GBreadcrumb
  :items="[
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'My post' },
  ]"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ label: string; href?: string }[]` | — (required) | Trail from root to current page. An item without `href` renders as the current page. |
| `ariaLabel` | `string` | `'Breadcrumb'` | `aria-label` of the `<nav>`. |
| `linkComponent` | `string \| Component` | `'a'` | Component used for links (for example `NuxtLink`; it must accept `href`). |

The source is in `packages/g-breadcrumb` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
