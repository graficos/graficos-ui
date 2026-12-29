# graficos.net design system (`g-*`)

Vue 3 components, blocks, templates and design tokens shared by
[graficos.net](https://graficos.net) and the
[nuxt-comments docs](https://nuxt-comments.graficos.net), published as independent
packages under the `@graficos` npm scope.

g-* is **open source under the MIT license**, but it is built and maintained primarily for
**personal use across graficos.net sites** (graficos.net, the nuxt-comments docs and upcoming
projects). It is not a general-purpose library with an outside support or stability
commitment — the API evolves with those sites. See the playground's Introduction page for
the full statement and credits.

- **Standalone packages** — every component, block and template is its own package
  (`@graficos/g-button`, `@graficos/g-header`, `@graficos/g-page-layout`, ...) with its
  own version, stylesheet and README. Install only what you use.
- **Atoms, blocks and templates** — not just primitives: the header, footer, hero,
  section title, page layout and docs layout from both sites are packages too. Blocks
  depend on atoms (for example `g-header` uses `g-logo`), bundle the atom CSS into their
  own `style.css` and keep atom JS imports external, so one install gives one working
  block.
- **Grouped like daisyUI** — the playground mirrors daisyUI's component docs categories
  (`Actions`, `Data display`, `Navigation`, `Layout`) and adds `Foundations` (theme) and
  `Templates` (page/docs layouts). Empty daisyUI groups (`Feedback`, `Data input`,
  `Mockup`) are left out until we have components for them.
- **One framework** — Vue 3 + TypeScript, no cross-framework runtime.
- **Design tokens, not a framework lock-in** — `@graficos/g-theme` exposes the
  graficos.net palette, fonts and semantic colours as CSS custom properties; component
  styles are plain CSS, so they work with or without Tailwind.
- **Playground instead of Storybook** — `playground/` is a small Vite app that renders
  each package's demo, install snippet, examples, props and notes from one registry.

Inspired by [uispace.dev](https://uispace.dev/) (small, independently usable components
you can browse and own), [ui-sdk.dev](https://ui-sdk.dev/docs) (behaviors and primitives
kept separate from presentation) and [daisyUI](https://daisyui.com/components/) (semantic
component classes grouped by UI role). We deliberately do not use shadcn components or
compile to multiple frameworks, and the current packages are presentational enough that
they do not need a behavior core yet — revisit `@ui-sdk/core` when we add menus,
popovers or comboboxes.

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
Data display, Navigation, Layout, Templates. Every component page shows the install
command, import, live demo, examples, props table, notes and a link to the package README.
Template demos render inside a fixed-height frame so the full-page layouts fit in the docs
shell.

### Deployment

The playground is deployed as a static-assets Cloudflare Worker named `graficos-ui`
(`playground/wrangler.json`) with the custom domain `ui.graficos.net`:

- Live: https://ui.graficos.net
- Deploy: `pnpm --dir playground run deploy` (builds the playground, then runs
  `wrangler deploy`; requires `wrangler login` or `CLOUDFLARE_API_TOKEN`)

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
.github/workflows/      ci.yml + publish.yml (changesets/action v2)
```

### Adding a component, block or template

1. Copy an existing `packages/g-*` folder: rename `package.json` to `@graficos/g-<name>`
   (keep `dependencies: { "@graficos/g-theme": "workspace:^" }` and
   `peerDependencies: { "vue": "^3.5.0" }`; add any atom packages the block composes),
   keep `tsconfig.json`.
2. Add `src/<Name>.vue`, `src/index.ts` (`import './style.css'`, export named `G<Name>`
   and default) and `src/style.css` (`@import '@graficos/g-theme/tokens.css';`
   + `@import '@graficos/g-atom/style.css';` for composed atoms + `.g-*` classes using
   tokens).
3. Write `README.md` (install, usage, props, slots, notes).
4. Add all packages as devDependency of the root `package.json` and the playground
   (`workspace:*`), add it to `playground/src/main.ts` and `playground/vite.config.ts`,
   add a demo + registry entry in `playground/src/registry.ts` with the right daisyUI
   group, and add a test.
5. Run `pnpm changeset` for a minor bump.

## Releasing

Packages are versioned **independently** with [Changesets](https://github.com/changesets/changesets).
When `@graficos/g-theme` or an atom changes, dependent packages get a patch bump
automatically (`updateInternalDependencies: "patch"`).

```bash
pnpm changeset          # describe the change and pick the packages
pnpm version-packages   # apply version bumps and changelogs
pnpm release            # build + changeset publish
```

The first version PR bumped every package to `0.1.0`. On push to `main`,
`.github/workflows/publish.yml` opens/updates the version PR or publishes the packed
packages.

**First publish (npm bootstrap):** npm only lets you add a trusted publisher (OIDC) to a
package that already exists, so the very first `0.1.0` publish has to run from a machine
logged in to npm (`npm login`, or an npm token in the environment):

```bash
npm login --auth-type=web
pnpm release
```

After the packages exist on npm, add a GitHub Actions trusted publisher **per package**
(owner `graficos`, repository `graficos-ui`, workflow `publish.yml`, allowed action
`npm publish`) — on npmjs.com under each package's Settings → Trusted publishing, or with
the `npm trust` CLI — so subsequent version PRs publish without tokens.

## License

MIT
