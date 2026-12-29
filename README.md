# graficos.net design system (`g-*`)

Vue 3 components, blocks, templates and design tokens shared by
[graficos.net](https://graficos.net), the
[nuxt-comments docs](https://nuxt-comments.graficos.net) and
[ShipTarget](https://shiptarget.graficos.net), published as independent
packages under the `@graficos` npm scope.

g-* is open source under the MIT license. I build and maintain it primarily for
personal use across these projects. It is not a general-purpose library with an
outside support or stability commitment, and its API evolves with those
projects. See the playground's Introduction page for the full statement and
credits.

## Packages

### Foundations

| Package | What it does | Extracted from |
| --- | --- | --- |
| [`@graficos/g-theme`](packages/g-theme/README.md) | Palette, fonts, semantic tokens, base page styles | `graficos.net` `main.css` palette + `nuxt-comments` `app.css` tokens |

### Actions

| Package | What it does | Extracted from |
| --- | --- | --- |
| [`@graficos/g-button`](packages/g-button/README.md) | Pill button, solid and dashed variants | `graficos.net` `.pill-button`, nuxt-comments CTAs |
| [`@graficos/g-theme-switcher`](packages/g-theme-switcher/README.md) | Light/system/dark switcher with view transitions + `useColorMode` ("Theme Controller") | `graficos.net` `ThemeSwitcher` + `useThemeTransition`, nuxt-comments `ThemeToggle` |

### Data input

| Package | What it does | Extracted from |
| --- | --- | --- |
| [`@graficos/g-select`](packages/g-select/README.md) | Accessible select (combobox + listbox) with keyboard navigation, typeahead and form support | New for ShipTarget filters and Inspector controls; behaviors inspired by UI SDK Select |

### Data display

| Package | What it does | Extracted from |
| --- | --- | --- |
| [`@graficos/g-avatar`](packages/g-avatar/README.md) | Avatar image with initial fallback | nuxt-comments comments demo, blog comments, user menu |
| [`@graficos/g-card`](packages/g-card/README.md) | Bordered content card | `graficos.net` `.card`, article/collection cards |
| [`@graficos/g-dashed-box`](packages/g-dashed-box/README.md) | Dashed orange panel | `graficos.net` `.dashed-box`, nuxt-comments landing |
| [`@graficos/g-logo`](packages/g-logo/README.md) | graficos.net wordmark | `graficos.net` `TheLogo` / `ImagesLogo`, nuxt-comments `GraficosLogo` |
| [`@graficos/g-tag`](packages/g-tag/README.md) | Outline topic tag and solid category badge ("Badge") | `graficos.net` `TopicsTopicLinks`, `BlogTagMedia`, collection category label |
| [`@graficos/g-time`](packages/g-time/README.md) | Formatted date in a `<time>` element | `graficos.net` `BaseTextsTheTime` |

### Navigation

| Package | Kind | What it does | Extracted from |
| --- | --- | --- | --- |
| [`@graficos/g-breadcrumb`](packages/g-breadcrumb/README.md) | Atom | Monospace breadcrumb trail | `graficos.net` `BaseTextsTheBreadcrumb` |
| [`@graficos/g-external-link`](packages/g-external-link/README.md) | Atom | External link with safe `rel`, icon and PDF marker | `graficos.net` `BaseTextsExternalLink` |
| [`@graficos/g-header`](packages/g-header/README.md) | Block | Site header (navbar) with logo, links, actions slot and mobile burger menu | `graficos.net` `head-nav` + `burger-menu`; nuxt-comments mobile header patterns |

### Layout

| Package | Kind | What it does | Extracted from |
| --- | --- | --- | --- |
| [`@graficos/g-footer`](packages/g-footer/README.md) | Block | Dark footer, compact and full variants with link rows/groups and slots | `graficos.net` `the-footer`, nuxt-comments `AppFooter` |
| [`@graficos/g-hero`](packages/g-hero/README.md) | Block | Landing hero with dashed title panel, pattern strip, actions and visual slots | nuxt-comments docs landing hero |
| [`@graficos/g-pattern-edges`](packages/g-pattern-edges/README.md) | Atom | Hatched diagonal-stripe frame edges | `graficos.net` `MainPresentationPatternEdges`, nuxt-comments `.pattern-edges` |
| [`@graficos/g-section-title`](packages/g-section-title/README.md) | Block | Dashed section title with optional subtitle and hatched pattern footer | `graficos.net` `TheTitle` + `DashedPattern` |

### Templates

| Package | What it does | Extracted from |
| --- | --- | --- |
| [`@graficos/g-docs-layout`](packages/g-docs-layout/README.md) | Docs layout: collapsible sidebar, article, optional aside/TOC, mobile drawer | nuxt-comments docs layout (`app.css` docs grid, sidebar collapse, mobile header) |
| [`@graficos/g-page-layout`](packages/g-page-layout/README.md) | Page layout: header, contained or full main, footer slots | `graficos.net` `default-layout.vue` and post layout |

See [`MIGRATION.md`](MIGRATION.md) for the full scan of both projects: what is extracted
now, what gets composed from these packages later, and what stays site-specific.

## Quick start

```bash
pnpm add @graficos/g-button @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-button/style.css'
import { GButton } from '@graficos/g-button'
```

```vue
<template>
  <GButton href="https://graficos.net">Read the blog</GButton>
</template>
```

A full page from the layout and navigation blocks:

```vue
<script setup lang="ts">
import { GHeader } from '@graficos/g-header'
import { GFooter } from '@graficos/g-footer'
import { GPageLayout } from '@graficos/g-page-layout'
import { GThemeSwitcher } from '@graficos/g-theme-switcher'
</script>

<template>
  <GPageLayout>
    <template #header>
      <GHeader :links="links">
        <template #actions><GThemeSwitcher /></template>
      </GHeader>
    </template>

    <h1>Page content</h1>

    <template #footer>
      <GFooter name="Paul Melero" tagline="human | engineer" :links="footerLinks" />
    </template>
  </GPageLayout>
</template>
```

Each package's `style.css` already inlines the theme tokens. Blocks and layouts that
render atoms also inline those atom styles, so importing the block/package stylesheet is
enough; installing the package pulls its dependencies (`@graficos/g-theme` plus any atoms
it composes). Add `@graficos/g-theme/style.css` when you also want the base page styles
(`html`/`body` background, text colour, selection). Fonts (IBM Plex Sans, IBM Plex Mono,
Montserrat 900 italic) are not bundled.

## Playground

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

The playground resolves workspace packages to their `src/` for hot reload, so it works
before running a build. It opens on a **Home** page and an **Introduction** page covering
what the library is, its personal-first open-source scope, how packages are grouped and a
dedicated **Credits & inspiration** section for [daisyUI](https://daisyui.com/components/),
[Zernonia's uispace](https://uispace.dev/) and [UI SDK](https://ui-sdk.dev/docs). A
**Brand assets** page in the same group lists the mark, wordmark, palette, favicons and
social images, each downloadable alone or as a zip bundle. Regenerate them with
`node scripts/brand-assets.mjs`.

The sidebar groups packages like daisyUI's component docs: Overview, Foundations, Actions,
Data input, Data display, Navigation, Layout, Templates. Every component page shows the install
command, import, live demo, examples, props table, notes and a link to the package README.
Template demos render inside a fixed-height frame so the full-page layouts fit in the docs
shell.

### Deployment

The playground is deployed as a static-assets Cloudflare Worker named `graficos-ui`
(`playground/wrangler.json`) with the custom domain `ui.graficos.net`:

- Live: https://ui.graficos.net
- Merges to `main` that touch `playground/`, `packages/` or the lockfile deploy
  automatically via `.github/workflows/deploy.yml`. It needs a `CLOUDFLARE_API_TOKEN`
  repo secret, an API token from the "Edit Cloudflare Workers" template scoped to
  the graficos account.
- Manual fallback: `pnpm --dir playground run deploy` (builds the playground, then runs
  `wrangler deploy`; requires `wrangler login` or `CLOUDFLARE_API_TOKEN`)

The Worker has no Workers Builds connection in the Cloudflare dashboard; deploys go
through GitHub Actions with the repo's pinned wrangler.

## Development

```bash
pnpm install
pnpm build            # build every package in dependency order into dist/ (JS + d.ts + style.css)
pnpm dev              # playground dev server
pnpm test             # build + vitest (component, block, template and package checks)
pnpm typecheck        # vue-tsc for tests/types and playground
pnpm build:playground # production build of the playground
pnpm check            # typecheck + test + playground build (what CI runs)
```

### Repository layout

```text
packages/
  g-theme/              tokens.css, base.css, style.css (no build step)
  g-<component>/        atom, block or template package
    package.json        @graficos/g-<component>, exports "." + "./style.css",
                        dependencies: @graficos/g-theme (+ atoms it composes)
    tsconfig.json       emits declarations to dist/
    README.md           short docs: install, usage, props/slots/notes
    src/
      Component.vue
      index.ts          imports ./style.css, exports GComponent and default
      style.css         imports @graficos/g-theme/tokens.css (+ atom styles for blocks) + .g-* rules
      types.ts          when public types are needed
playground/             Vite Vue app, registry-driven docs grouped by daisyUI categories
scripts/build.mjs       topological Vite lib build + vue-tsc declarations; keeps @graficos/*
                        imports external in JS and bundles imported atom CSS
scripts/brand-assets.mjs regenerates the playground/public brand assets (mark + wordmark
                        variants, favicons, og image, avatar, PWA manifest colours, zip
                        bundle) from the SVG masters and the g-theme palette
test/                   vitest suites against the built packages + type imports
.changeset/             changesets config + initial release changeset
.github/workflows/      ci.yml, deploy.yml (playground to ui.graficos.net) + publish.yml (changesets/action v2)
```

### Adding a component, block or template

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full checklist: package layout,
playground wiring, tests, changeset, first-publish bootstrap and trusted
publisher setup through the `npm trust` CLI.

## Releasing

Packages are versioned **independently** with [Changesets](https://github.com/changesets/changesets).
When `@graficos/g-theme` or an atom changes, dependent packages get a patch bump
automatically (`updateInternalDependencies: "patch"`).

```bash
pnpm changeset          # describe the change and pick the packages
pnpm version-packages   # apply version bumps and changelogs
pnpm release            # build + changeset publish (manual fallback)
```

On push to `main`, `.github/workflows/publish.yml` opens or updates the **Version
Packages** pull request; merging it packs and publishes the packages through OIDC
trusted publishing.

New packages need a one-time manual bootstrap publish with `pnpm publish` (never
`npm publish`, which leaves `workspace:^` in the tarball) and a trusted publisher
configured with `npm trust github`. See [CONTRIBUTING.md](CONTRIBUTING.md#first-publish-bootstrap)
for the exact commands and verification steps.

## License

MIT
