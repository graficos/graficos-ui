# Migration scan

Inventory of UI used by **graficos.net** (`graficos.net/app/`) and the
**nuxt-comments docs** (`nuxt-comments/docs/app/`), and what happens to each piece.

Legend:

- **Extract now** — shipped as a standalone `@graficos/g-*` package.
- **Compose later** — stays in the app for now; migrate by composing it from packages
  (or extract as its own package when it repeats in the new project).
- **Keep** — app-specific; not a design-system primitive/block.
- **Replace** — delete the local implementation once the package is adopted.

Grouping follows daisyUI's component docs: **Actions**, **Data display**, **Navigation**,
**Layout**, plus **Foundations** and **Templates** (page layouts).

## Extracted now (Phase 1 + blocks/templates)

| Package | Group / kind | Source (graficos.net) | Source (nuxt-comments docs) |
| --- | --- | --- | --- |
| `@graficos/g-theme` | Foundations | `assets/css/main.css` palette and font tokens | `app/app.css` palette, font vars, `@theme inline` mapping |
| `@graficos/g-button` | Actions / atom | `.pill-button` in `_components.css`, newsletter form and comments login | landing CTAs (solid orange + dashed), `DocsPageHeaderLinks` button styling direction |
| `@graficos/g-theme-switcher` | Actions / atom | `main-presentation/theme-switcher/*` + `useThemeTransition.ts` + `_theme-transition.css` | `components/ThemeToggle.vue` (header variant) |
| `@graficos/g-avatar` | Data display / atom | user menu / blog comments avatar markup | `home/comments-demo/CommentsCommentItem.vue` avatar styling |
| `@graficos/g-card` | Data display / atom | `.card` in `_components.css`, `blog/article-card.vue`, `collections/collection-card.vue` | section cards (currently `.dashed-box` links) |
| `@graficos/g-dashed-box` | Data display / atom | `.dashed-box` class, `base-texts/TheTitle/TheTitle.vue` surface | `.dashed-box` hero and section cards in `app.css` / `pages/index.vue` |
| `@graficos/g-logo` | Data display / atom | `brand/TheLogo.vue`, `images/logo.vue` | `components/GraficosLogo.vue` |
| `@graficos/g-tag` | Data display / atom | `topics/topic-links.vue`, `blog/tag-media.vue`, collection category label | — (future use for topic-like chips) |
| `@graficos/g-time` | Data display / atom | `base-texts/the-time.vue` | — |
| `@graficos/g-breadcrumb` | Navigation / atom | `base-texts/TheBreadcrumb.vue` | — |
| `@graficos/g-external-link` | Navigation / atom | `base-texts/external-link.vue` | — |
| `@graficos/g-header` | Navigation / block | `main-presentation/head-nav.vue` + `burger-menu.vue` | docs mobile header + brand row patterns (`AppHeader`, `BrandLogo`) |
| `@graficos/g-footer` | Layout / block | `main-presentation/the-footer.vue` (full variant) | `components/AppFooter.vue` (compact variant) |
| `@graficos/g-hero` | Layout / block | hero pattern reusable for posts/landing | `pages/index.vue` hero (dashed panel, pattern strip, CTAs, visual) |
| `@graficos/g-pattern-edges` | Layout / atom | `main-presentation/pattern-edges.vue` | `.pattern-edges` strip in `pages/index.vue` |
| `@graficos/g-section-title` | Layout / block | `base-texts/TheTitle/TheTitle.vue` + `components/DashedPattern.vue` | — |
| `@graficos/g-docs-layout` | Templates | — | docs layout in `app/app.css` (sidebar/content/aside grid), `DocsAsideLeftTop.vue` collapse, docs mobile header, `DocsAsideLeftBody` structure |
| `@graficos/g-page-layout` | Templates | `main-presentation/default-layout.vue` (contained/full), `layouts/post.vue` | — |

## graficos.net scan

| Component / CSS | Decision | Notes |
| --- | --- | --- |
| `assets/css/main.css` palette, fonts, radii | **Extract now** → `g-theme` | Keep Tailwind `@theme inline` mapping pointing at `--g-color-*` or map in site CSS. |
| `assets/css/_theme-transition.css` | **Replace** → `g-theme-switcher` | View-transition CSS ships in the switcher's style.css. |
| `_components.css` `.pill-button` | **Replace** → `g-button` | Used in newsletter form, comments login. |
| `_components.css` `.card` | **Replace** → `g-card` | Article, collection and tag-cloud cards share it. |
| `_components.css` `.dashed-box` | **Replace** → `g-dashed-box` | Also used by `GSectionTitle` / hero. |
| `_components.css` `.article-post`, `.post-container` | **Keep** (candidate `g-prose`) | Long-form Content renderer styles; not extracted yet. |
| `base-texts/TheLogo` | **Replace** → `g-logo` | — |
| `base-texts/external-link.vue` | **Replace** → `g-external-link` | Keeps `me noopener noreferrer`, icon, PDF superscript. |
| `base-texts/the-time.vue` | **Replace** → `g-time` | Package fixes the invalid `date-time` attribute to `datetime`. |
| `base-texts/TheBreadcrumb.vue` | **Compose later** → `g-breadcrumb` | JSON-LD (`useJsonLd`) stays in the app; pass `items` to `GBreadcrumb`. |
| `base-texts/TheTitle/*` (incl. `DashedPattern.vue`) | **Replace** → `g-section-title` | Per-instance SVG pattern id fixes the hardcoded `pattern-checkers` id. |
| `base-texts/email.vue` | **Keep** | Anti-spam obfuscation, site-specific. |
| `brand/TheLogo.vue` | **Replace** → `g-logo` | — |
| `images/logo.vue` | **Replace** → `g-logo` | Same SVG with 0.7 opacity; use CSS opacity. |
| `images/icons/*`, `images/social-networks.vue` | **Keep** | Brand icons/social config; optional future `g-social-icons` package for `GFooter`'s `actions` slot. |
| `images/valve.vue` | **Keep** | Bespoke decorative SVG. |
| `GIcon.vue` | **Keep** | Iconify wrapper; library components inline their few SVGs, no Iconify dependency. |
| `blog/article-card.vue` | **Compose later** → `g-card` + `g-time` + `g-tag` | Site-specific article data mapping. |
| `blog/article-date.vue` | **Compose later** → `g-time` | "Last modified" logic stays in app. |
| `blog/article-list.vue` | **Keep** | Content layout. |
| `blog/tag-cloud.vue`, `blog/tag-media.vue` | **Compose later** → `g-card` + `g-tag` | Tag counts and accordion stay in app. |
| `blog/comments.vue` | **Compose later** | Integration with `@graficos/nuxt-comments`; reuse `g-button`/`g-tag` styles where they match; custom composer CSS is site-owned. |
| `blog/web-mentions.vue` | **Keep** | Content-specific. |
| `collections/collection-card.vue`, `collection-grid.vue` | **Compose later** → `g-card` + `g-tag` + `g-time` + `g-external-link` | Grid stays layout. |
| `content/Prose*.vue` | **Keep** | Nuxt Content renderers. |
| `home/*` sections (`WhatIsGraficosNet`, `WhoAmI`, `FeaturedCollections`, `SkillsAndInterests/*`) | **Keep** | Bespoke home visuals; migrate their `TheTitle` → `GSectionTitle`, `PatternEdges`, `GLogo`. Home jumbo `Letters` animation stays site-specific. |
| `main-presentation/pattern-edges.vue` | **Replace** → `g-pattern-edges` | — |
| `main-presentation/theme-switcher/*` + `useThemeTransition.ts` | **Replace** → `g-theme-switcher` | `useColorMode` replaces local transition composable; header and footer switches stay in sync. |
| `main-presentation/head-nav.vue` | **Replace** → `g-header` | Pass `links` (add `active` from route) and put `user-menu` + `icons-menu` in `actions` slot; `GHeader` brings its own mobile menu. |
| `main-presentation/burger-menu.vue` | **Replace** → `g-header` | Built-in burger menu; auth-specific profile/logout links move to a custom `actions`/mobile extra if needed. |
| `main-presentation/icons-menu.vue` | **Compose later** | Swap `ThemeSwitcher` for `GThemeSwitcher`; social icons stay (candidate `g-social-icons`). |
| `main-presentation/user-menu.vue` | **Keep** | Auth-specific popover/account panel; pass into `GHeader`'s `actions` slot; later use `g-avatar`. |
| `main-presentation/default-layout.vue` | **Replace** → `g-page-layout` | Use `container="contained"` (default) or `container="full"`; keep curves background in a site wrapper/decor element. |
| `main-presentation/the-footer.vue` | **Replace** → `g-footer` (`variant="full"`) | `media` slot for dashed triangle/sticker, `actions` slot for icons menu, `groups` from `config/pages.ts`. |
| `layouts/full.vue` | **Replace** → `g-page-layout container="full"` | — |
| `layouts/post.vue` | **Replace** → `g-page-layout` | Add `pb-24` spacing via page content if needed. |
| `newsletter/form.vue`, `newsletter/signup.vue` | **Keep** | Turnstile + subscribe endpoint are app-specific; swap button markup to `g-button`, title to `g-section-title`. |
| `topics/topic-links.vue` | **Compose later** → `g-tag` | Topic lookup stays in app. |
| `topics/content-list.vue` | **Compose later** → `g-time` + `g-tag` + `g-external-link` | — |
| `pages/*`, `app.vue`, `error.vue` | **Keep** | Site pages; migrate component usage inside them. |

## nuxt-comments docs scan

| Component / CSS | Decision | Notes |
| --- | --- | --- |
| `app/app.css` palette + font variables | **Replace** → `g-theme/tokens.css` | Keep Nuxt UI `--ui-*` semantic mapping and docs layout rules in the docs app. |
| `app/app.css` `.pattern-edges` | **Replace** → `g-pattern-edges` | Landing top strip uses single `top` side. |
| `app/app.css` `.dashed-box` | **Replace** → `g-dashed-box` | Hero box and landing section cards. |
| Landing hero in `pages/index.vue` | **Replace** → `g-hero` + `g-button` + `g-dashed-box` | Hero eyebrow, title panel, description, CTAs and right visual slot. |
| Landing CTA classes in `pages/index.vue` | **Replace** → `g-button` | Solid orange and dashed variants. |
| Section cards grid in `pages/index.vue` | **Compose later** | Grid of `GDashedBox as="a"` links; keep page data mapping. |
| `components/GraficosLogo.vue` | **Replace** → `g-logo` | `BrandLogo` keeps the NuxtLink + `nuxt-comments` wordmark wrapper. |
| `components/ThemeToggle.vue` | **Replace header variant** → `g-theme-switcher` | Sidebar toggle sits on a light surface; add a light-surface variant (or keep two-state local toggle) before deleting it. |
| `components/AppFooter.vue` | **Replace** → `g-footer` (compact) | Pass name/tagline/links (links are anchors; decide NuxtLink strategy). |
| `components/BrandLogo.vue`, `AppHeader.vue`, `AppHeaderBody.vue`, `AppHeaderLeft.vue` | **Keep** | Docus/Nuxt UI header shell and navigation. |
| `components/DocsAsideLeftTop.vue`, `DocsAsideLeftBody.vue` | **Compose later** → `g-docs-layout` | Docus `UPage`/`UPageAside` slots currently own the layout; template slots mirror `brand`, `sidebar-top`, `sidebar`, `sidebar-footer`, `mobile-actions`, default, `aside`. |
| docs layout CSS in `app/app.css` (`.docs-layout`, `.docs-aside`, mobile header, sidebar collapse/expand, `html.docs-sidebar-collapsed`) | **Replace when moving off Docus** → `g-docs-layout` | Template provides the 268px sticky sidebar, 1172px content grid, 1280px aside, mobile drawer and desktop collapse/expand. |
| `components/DocsPageHeaderLinks.vue` | **Keep** | Docus-specific copy/raw/open-in actions. |
| `components/HeaderSearchButton.vue` | **Keep** | Docus content search trigger; pass into `sidebar-top` / `mobile-actions` slots when adopting `g-docs-layout`. |
| `components/home/comments-demo/*` | **Keep** | Product demo with its own always-dark illustration palette; not design-system primitives (may reuse `g-avatar` later). |
| `app/app.css` search, `.nc-prose`, Nuxt UI token overrides | **Keep** | Docus shell, search and article prose; candidate `g-prose` later. |
| `app/layouts/docs.vue`, `app/pages/**`, `content/docs/**` | **Keep** | Docs pages/content. |

## Follow-up candidates (Phase 2+)

Not extracted now because they are either app-specific, single-use, or need a behavior
core:

- **`g-prose`** — shared typography for `.article-post` / `.nc-prose`.
- **`g-input` / `g-field`** — newsletter inputs and comments composer textarea; add
  labels, hints and error states in one place.
- **`g-menu` / `g-popover` / `g-drawer`** — user menu, auth menu, Docus mobile sidebar;
  this is where `@ui-sdk/core` behaviors would actually pay off.
- **`g-social-icons`** — social links row shared by footer actions and header.
- **Composite content cards** (`g-article-card`, `g-collection-card`) — only if the new
  project needs the same content card shapes.
- **Light-surface theme toggle** — compact two-state or 3-mode variant for sidebars.

## Gaps and API notes to settle during migration

- **Links and routing**: `GButton`, `GTag`, `GBreadcrumb`, `GHeader`, `GFooter` render
  plain `<a>` for `href` (no NuxtLink dependency). For client-side navigation in Nuxt
  either pass `href` (full navigation) or add a NuxtLink adapter/wrapper. `GHeader`
  links take a manual `active` flag instead of reading the router.
- **Header actions duplication**: `GHeader` renders its `actions` slot in the desktop bar
  and in the mobile menu. `GThemeSwitcher` stays in sync because it shares module state;
  avoid actions with duplicate DOM ids or expensive side effects.
- **Footer full variant**: the graficos.net footer's sticker image and social icons live in
  the `media` and `actions` slots; the dashed triangle is decoration, not built in.
- **Theme switcher surface**: `GThemeSwitcher` is styled for dark bars (header/footer in
  both modes). The docs sidebar toggle on a light surface still needs a variant.
- **Docs layout vs Docus**: `nuxt-comments` docs currently composes Docus `UPage`
  components. Adopt `GDocsLayout` when moving off Docus overrides (or when bootstrapping
  the new project's docs); until then keep the Docus overrides in `app.css`. Default
  anchor styling inside the sidebar is basic and does not replace Docus navigation
  groups/search.
- **Link colour tokens**: `--g-link` is lush-aqua in light and often-orange in dark (the
  docs style). graficos.net's base link rule is lush-aqua in light and perfect-white with
  orange decoration in dark; reconcile in `g-theme` or keep site link overrides during
  migration.
- **Container width**: `GPageLayout` contained main uses `max-width: 80rem` with fluid
  padding; graficos.net's Tailwind container has per-breakpoint widths. Compare on a real
  page and adjust tokens/classes if spacing differs.
- **Tailwind interplay**: component CSS is unlayered with single-class specificity and
  relies on custom properties, so it coexists with Tailwind v4; utility overrides may need
  `!` or custom properties where the site currently relies on cascade order. Verify on the
  first page migrated (newsletter signup or landing hero).
- **Breadcrumb JSON-LD** stays in the site (`useJsonLd`); the component only renders the
  visible trail.

## Suggested migration order

1. **graficos.net**: adopt `g-theme` tokens → replace leaf primitives (`GLogo`,
   `GTime`, `GExternalLink`, `GPatternEdges`, `GThemeSwitcher`, `GButton`, `GDashedBox`,
   `GSectionTitle`, `GBreadcrumb`) → swap header/footer/layout (`GHeader` with custom
   `user-menu` in `actions`, `GFooter variant="full"`, `GPageLayout`) → move `.card`
   usages to `GCard` → compose article/collection/topic cards → remove duplicated CSS from
   `main.css`, `_theme-transition.css`, `_components.css`, `default-layout.vue`,
   `the-footer.vue`, `head-nav.vue`, `burger-menu.vue`, `TheTitle`.
2. **nuxt-comments docs**: swap palette import and `GraficosLogo` → landing hero to
   `GHero` + `GButton`, landing cards to `GDashedBox`, `GThemeSwitcher` header variant,
   `GFooter` compact → plan Docus → `GDocsLayout` move (sidebar/search/theme slots) →
   delete `.pattern-edges`, `.dashed-box`, `ThemeToggle`, `AppFooter` duplicates.
3. **New project**: start directly from `@graficos/g-*` packages, composing
   `GPageLayout` + `GHeader` + `GHero`/`GSectionTitle` + `GFooter` (or `GDocsLayout` for
   docs).
