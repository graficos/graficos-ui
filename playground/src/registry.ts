import type { Component } from 'vue'
import HomePage from './pages/HomePage.vue'
import IntroductionPage from './pages/IntroductionPage.vue'
import BrandAssetsPage from './pages/BrandAssetsPage.vue'
import AvatarDemo from './demos/AvatarDemo.vue'
import BreadcrumbDemo from './demos/BreadcrumbDemo.vue'
import ButtonDemo from './demos/ButtonDemo.vue'
import CardDemo from './demos/CardDemo.vue'
import DashedBoxDemo from './demos/DashedBoxDemo.vue'
import DocsLayoutDemo from './demos/DocsLayoutDemo.vue'
import ExternalLinkDemo from './demos/ExternalLinkDemo.vue'
import FooterDemo from './demos/FooterDemo.vue'
import HeaderDemo from './demos/HeaderDemo.vue'
import HeroDemo from './demos/HeroDemo.vue'
import LogoDemo from './demos/LogoDemo.vue'
import PageLayoutDemo from './demos/PageLayoutDemo.vue'
import PatternEdgesDemo from './demos/PatternEdgesDemo.vue'
import SectionTitleDemo from './demos/SectionTitleDemo.vue'
import SelectDemo from './demos/SelectDemo.vue'
import TagDemo from './demos/TagDemo.vue'
import ThemeDemo from './demos/ThemeDemo.vue'
import ThemeSwitcherDemo from './demos/ThemeSwitcherDemo.vue'
import TimeDemo from './demos/TimeDemo.vue'

export interface PropRow {
  name: string
  type: string
  default?: string
  description: string
}

export interface Example {
  title: string
  code: string
}

export type ComponentGroup =
  | 'Overview'
  | 'Foundations'
  | 'Actions'
  | 'Data input'
  | 'Data display'
  | 'Navigation'
  | 'Layout'
  | 'Templates'

interface BasePage {
  slug: string
  name: string
  group: ComponentGroup
  description: string
}

export interface ComponentPage extends BasePage {
  kind: 'component'
  install: string
  importCode: string
  demo: Component
  examples: Example[]
  props?: PropRow[]
  notes?: string[]
}

export interface OverviewPage extends BasePage {
  kind: 'overview'
  custom: Component
}

export type Page = ComponentPage | OverviewPage

const install = (pkg: string) => `pnpm add ${pkg} @graficos/g-theme`

export const pages: Page[] = [
  // Overview
  {
    slug: 'home',
    name: 'Home',
    group: 'Overview',
    description: 'The graficos.net design system: open source, personal first.',
    kind: 'overview',
    custom: HomePage,
  },
  {
    slug: 'introduction',
    name: 'Introduction',
    group: 'Overview',
    description: 'What g-* is, how it is grouped and the ideas it is built on.',
    kind: 'overview',
    custom: IntroductionPage,
  },
  {
    slug: 'brand-assets',
    name: 'Brand assets',
    group: 'Overview',
    description: 'The graficos mark, wordmark, favicons, og image and palette, downloadable as files or a zip bundle.',
    kind: 'overview',
    custom: BrandAssetsPage,
  },
  // Foundations
  {
    slug: 'g-theme',
    kind: 'component',
    name: 'g-theme',
    group: 'Foundations',
    description: 'Design tokens and base page styles shared by every package: the graficos.net palette, fonts and light/dark semantic colours.',
    install: 'pnpm add @graficos/g-theme',
    importCode: `import '@graficos/g-theme/style.css'`,
    demo: ThemeDemo,
    examples: [
      {
        title: 'Use tokens in your own CSS',
        code: `.panel {
  background-color: var(--g-bg-elevated);
  color: var(--g-text);
  border: 1px dashed var(--g-accent);
  font-family: var(--g-font-mono);
}`,
      },
      {
        title: 'Dark mode',
        code: `// Add the \`dark\` class to <html>, or let GThemeSwitcher manage it.
document.documentElement.classList.add('dark')`,
      },
    ],
    notes: [
      'Every component style.css already inlines tokens.css, so installing one component package works without a separate token import.',
      'Fonts are not bundled: load IBM Plex Sans, IBM Plex Mono and Montserrat 900 italic (or rely on the system fallbacks).',
    ],
  },

  // Actions
  {
    slug: 'g-button',
    kind: 'component',
    name: 'g-button',
    group: 'Actions',
    description: 'Pill button in solid (primary) and dashed (secondary) variants. Renders a link when href is set.',
    install: install('@graficos/g-button'),
    importCode: `import '@graficos/g-button/style.css'
import { GButton } from '@graficos/g-button'`,
    demo: ButtonDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GButton>Read the docs</GButton>
<GButton variant="dashed" size="sm">Server API</GButton>
<GButton href="https://graficos.net" target="_blank">Visit</GButton>`,
      },
    ],
    props: [
      { name: 'variant', type: "'solid' | 'dashed'", default: "'solid'", description: 'Solid orange action or dashed secondary action.' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Padding and text size.' },
      { name: 'href', type: 'string', description: 'Renders an anchor instead of a button.' },
      { name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", description: 'Native button type (ignored when href is set).' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the button; links get aria-disabled and leave the tab order.' },
    ],
  },
  {
    slug: 'g-select',
    kind: 'component',
    name: 'g-select',
    group: 'Data input',
    description: 'Accessible select with a popup listbox, keyboard navigation, typeahead and form support.',
    install: install('@graficos/g-select'),
    importCode: `import '@graficos/g-select/style.css'
import { GSelect } from '@graficos/g-select'`,
    demo: SelectDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<script setup lang="ts">
import { ref } from 'vue'
import '@graficos/g-select/style.css'
import { GSelect } from '@graficos/g-select'

const region = ref('europe')
const regions = [
  { value: 'global', label: 'Worldwide' },
  { value: 'europe', label: 'Europe' },
]
</script>

<template>
  <label>
    Region
    <GSelect v-model="region" :items="regions" />
  </label>
</template>`,
      },
      {
        title: 'String items, placeholder and disabled option',
        code: `<GSelect v-model="plan" :items="['Free', 'Pro', 'Team']" placeholder="Select a plan" />

<GSelect
  v-model="country"
  :items="[
    { value: 'fr', label: 'France' },
    { value: 'dk', label: 'Denmark', disabled: true },
  ]"
/>`,
      },
      {
        title: 'Form submission',
        code: `<form>
  <GSelect v-model="region" name="region" :items="regions" />
  <button type="submit">Save</button>
</form>`,
      },
    ],
    props: [
      { name: 'modelValue', type: 'string | null', description: 'Selected value. Use v-model.' },
      { name: 'items', type: "(string | { value: string; label: string; disabled?: boolean })[]", default: '[]', description: 'Options shown in the popup list.' },
      { name: 'placeholder', type: 'string', default: "'Select an option'", description: 'Text shown while nothing is selected.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the trigger.' },
      { name: 'name', type: 'string', description: 'Renders a hidden input with the selected value for forms.' },
    ],
    notes: [
      'Emits update:modelValue and change (both with the new value).',
      'Attributes such as id, class, style, aria-label and aria-labelledby go to the trigger button, so a wrapping label names the select.',
      'Keyboard: arrows, Home/End, PageUp/PageDown, Enter, Space, Escape, Tab, Alt+ArrowUp and typeahead. Closed trigger typing selects the next match without opening the list.',
      'The popup teleports to body, flips above the trigger when space below is short and closes on outside press.',
      'Trigger uses role="combobox" with aria-expanded, aria-controls and aria-activedescendant; options use role="option" and aria-selected.',
    ],
  },
  {
    slug: 'g-theme-switcher',
    kind: 'component',
    name: 'g-theme-switcher',
    group: 'Actions',
    description: 'Light / system / dark toggle for dark headers and footers, with view-transition reveal and shared state.',
    install: install('@graficos/g-theme-switcher'),
    importCode: `import '@graficos/g-theme-switcher/style.css'
import { GThemeSwitcher, useColorMode } from '@graficos/g-theme-switcher'`,
    demo: ThemeSwitcherDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<header class="bg-blue-graphite dark:bg-corbeau">
  <GThemeSwitcher />
</header>`,
      },
      {
        title: 'Read the current mode',
        code: `import { useColorMode } from '@graficos/g-theme-switcher'

const { preference, resolved, setPreference } = useColorMode()`,
      },
      {
        title: 'Controlled (host color mode)',
        code: `<script setup lang="ts">
const colorMode = useColorMode()
</script>

<template>
  <GThemeSwitcher
    :preference="colorMode.preference"
    @update:preference="colorMode.preference = $event"
  />
</template>`,
      },
    ],
    props: [
      { name: 'preference', type: "'light' | 'dark' | 'system'", description: 'Controlled mode. Omit to use the built-in state; controlled switchers emit update:preference.' },
    ],
    notes: [
      'Toggles the dark class on <html> and persists the choice in localStorage under g-color-mode.',
      'All switcher instances share state. In SSR apps set the initial dark class with an inline script to avoid a light flash.',
      'Pass preference + update:preference to bind it to a host color-mode store (as the nuxt-comments docs does with @nuxtjs/color-mode).',
    ],
  },

  // Data display
  {
    slug: 'g-avatar',
    kind: 'component',
    name: 'g-avatar',
    group: 'Data display',
    description: 'Circular avatar with an image and a first-initial fallback.',
    install: install('@graficos/g-avatar'),
    importCode: `import '@graficos/g-avatar/style.css'
import { GAvatar } from '@graficos/g-avatar'`,
    demo: AvatarDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GAvatar src="/avatar.jpg" alt="Paul Melero" name="Paul Melero" />
<GAvatar name="Mara" style="--g-avatar-size: 2.5rem" />`,
      },
    ],
    props: [
      { name: 'src', type: 'string', description: 'Image URL. When omitted, renders the initial.' },
      { name: 'alt', type: 'string', default: "''", description: 'Image alternative text.' },
      { name: 'name', type: 'string', description: 'Name used for the initial fallback (falls back to "?").' },
    ],
    notes: ['Override the size with the --g-avatar-size CSS custom property (default 2rem).'],
  },
  {
    slug: 'g-card',
    kind: 'component',
    name: 'g-card',
    group: 'Data display',
    description: 'Bordered content surface used for article, collection and tag cards.',
    install: install('@graficos/g-card'),
    importCode: `import '@graficos/g-card/style.css'
import { GCard } from '@graficos/g-card'`,
    demo: CardDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GCard>
  <h2>Article title</h2>
  <p>Short extract.</p>
</GCard>`,
      },
    ],
    props: [
      { name: 'as', type: 'string', default: "'article'", description: 'Element or component rendered as the card root.' },
    ],
  },
  {
    slug: 'g-dashed-box',
    kind: 'component',
    name: 'g-dashed-box',
    group: 'Data display',
    description: 'Dashed orange panel used for the nuxt-comments hero, section cards and callouts.',
    install: install('@graficos/g-dashed-box'),
    importCode: `import '@graficos/g-dashed-box/style.css'
import { GDashedBox } from '@graficos/g-dashed-box'`,
    demo: DashedBoxDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GDashedBox class="px-6 py-8">
  <p>@graficos/nuxt-comments</p>
  <h1>Threaded comments for Nuxt 4</h1>
</GDashedBox>

<GDashedBox as="a" href="/docs" class="block p-5">Read the docs</GDashedBox>`,
      },
    ],
    props: [
      { name: 'as', type: 'string | Component', default: "'div'", description: 'Element or component rendered as the box root (e.g. NuxtLink); pass its target as an attribute.' },
    ],
    notes: [
      'Override the fill with --g-dashed-box-bg and --g-dashed-box-bg-dark (defaults: 14% light, 50% dark).',
    ],
  },
  {
    slug: 'g-logo',
    kind: 'component',
    name: 'g-logo',
    group: 'Data display',
    description: 'The graficos.net wordmark as an inline SVG that inherits currentColor.',
    install: install('@graficos/g-logo'),
    importCode: `import '@graficos/g-logo/style.css'
import { GLogo } from '@graficos/g-logo'`,
    demo: LogoDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GLogo class="h-8" style="color: var(--g-link)" />
<GLogo label="graficos.net home" style="height: 96px" />`,
      },
    ],
    props: [
      { name: 'label', type: 'string', default: "'graficos.net'", description: 'Accessible label and SVG title.' },
    ],
  },
  {
    slug: 'g-tag',
    kind: 'component',
    name: 'g-tag',
    group: 'Data display',
    description: 'Monospace outline tag for topics and a solid orange badge for collection categories.',
    install: install('@graficos/g-tag'),
    importCode: `import '@graficos/g-tag/style.css'
import { GTag } from '@graficos/g-tag'`,
    demo: TagDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GTag href="/topics/nuxt">Nuxt</GTag>
<GTag variant="solid">Collection</GTag>`,
      },
    ],
    props: [
      { name: 'variant', type: "'outline' | 'solid'", default: "'outline'", description: 'Outline tag or uppercase solid category badge.' },
      { name: 'href', type: 'string', description: 'Renders an anchor instead of a span.' },
    ],
  },
  {
    slug: 'g-time',
    kind: 'component',
    name: 'g-time',
    group: 'Data display',
    description: 'Formatted long date (en-GB by default) inside a time element with a machine-readable datetime.',
    install: install('@graficos/g-time'),
    importCode: `import '@graficos/g-time/style.css'
import { GTime } from '@graficos/g-time'`,
    demo: TimeDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GTime date="2026-12-27" />
<GTime date="2026-12-27T10:00:00Z" locale="es-ES" />`,
      },
    ],
    props: [
      { name: 'date', type: 'string', default: "''", description: 'ISO date string. Empty or invalid values render nothing.' },
      { name: 'locale', type: 'string', default: "'en-GB'", description: 'Intl.DateTimeFormat locale.' },
    ],
  },

  // Navigation
  {
    slug: 'g-breadcrumb',
    kind: 'component',
    name: 'g-breadcrumb',
    group: 'Navigation',
    description: 'Monospace breadcrumb trail for content pages.',
    install: install('@graficos/g-breadcrumb'),
    importCode: `import '@graficos/g-breadcrumb/style.css'
import { GBreadcrumb } from '@graficos/g-breadcrumb'`,
    demo: BreadcrumbDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GBreadcrumb
  :items="[
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'My post' },
  ]"
/>`,
      },
    ],
    props: [
      { name: 'items', type: '{ label: string; href?: string }[]', description: 'Trail from root to current page. The last item without href becomes the current page.' },
      { name: 'ariaLabel', type: 'string', default: "'Breadcrumb'", description: 'aria-label of the nav element.' },
    ],
  },
  {
    slug: 'g-external-link',
    kind: 'component',
    name: 'g-external-link',
    group: 'Navigation',
    description: 'External link with safe rel attributes, optional open-in-new icon and automatic PDF marker.',
    install: install('@graficos/g-external-link'),
    importCode: `import '@graficos/g-external-link/style.css'
import { GExternalLink } from '@graficos/g-external-link'`,
    demo: ExternalLinkDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GExternalLink href="https://github.com/graficos">GitHub</GExternalLink>
<GExternalLink href="https://example.com" has-icon>Example</GExternalLink>
<GExternalLink href="/files/report.pdf">Annual report</GExternalLink>`,
      },
    ],
    props: [
      { name: 'href', type: 'string', description: 'Destination URL.' },
      { name: 'hasIcon', type: 'boolean', default: 'false', description: 'Appends the open-in-new icon.' },
    ],
    notes: ['Always sets target="_blank" and merges rel tokens with "me noopener noreferrer". title defaults to href.'],
  },
  {
    slug: 'g-header',
    kind: 'component',
    name: 'g-header',
    group: 'Navigation',
    description: 'Site header block (navbar): brand logo, navigation links, actions slot and a full-screen mobile burger menu.',
    install: install('@graficos/g-header'),
    importCode: `import '@graficos/g-header/style.css'
import { GHeader } from '@graficos/g-header'`,
    demo: HeaderDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<script setup lang="ts">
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
</template>`,
      },
      {
        title: 'Custom brand',
        code: `<GHeader :links="links">
  <template #brand>
    <a href="/" class="g-header__logo"><GLogo /></a>
  </template>
</GHeader>`,
      },
    ],
    props: [
      { name: 'links', type: '{ label: string; href: string; title?: string; active?: boolean; external?: boolean }[]', default: '[]', description: 'Desktop navigation links and mobile menu items.' },
      { name: 'sticky', type: 'boolean', default: 'true', description: 'Keeps the bar sticky at the top of the viewport.' },
    ],
    notes: [
      'Slots: brand (replaces default logo link) and actions (rendered in the desktop bar and mobile menu).',
      'Mobile menu closes on link click or Escape, locks body scroll and focuses the menu.',
      'Header is always a dark bar: blue-graphite in light mode, corbeau in dark mode.',
    ],
  },

  // Layout
  {
    slug: 'g-footer',
    kind: 'component',
    name: 'g-footer',
    group: 'Layout',
    description: 'Dark site footer block in compact (docs) and full (graficos.net) variants, with link rows or titled groups and slots.',
    install: install('@graficos/g-footer'),
    importCode: `import '@graficos/g-footer/style.css'
import { GFooter } from '@graficos/g-footer'`,
    demo: FooterDemo,
    examples: [
      {
        title: 'Compact',
        code: `<GFooter
  name="Paul Melero"
  tagline="human | engineer"
  :links="[
    { label: 'graficos.net', href: 'https://graficos.net' },
    { label: 'GitHub', href: 'https://github.com/graficos/nuxt-comments' },
    { label: 'Docs', href: '/docs' },
  ]"
/>`,
      },
      {
        title: 'Full',
        code: `<GFooter
  variant="full"
  name="Paul Melero"
  tagline="human | engineer"
  :groups="[
    { title: 'Navigation', links: [{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }] },
    { title: 'Sharing', links: [{ label: 'Blog', href: '/blog' }, { label: 'Topics', href: '/topics' }] },
  ]"
>
  <template #media><GLogo /></template>
  <template #actions><GThemeSwitcher /></template>
</GFooter>`,
      },
    ],
    props: [
      { name: 'variant', type: "'compact' | 'full'", default: "'compact'", description: 'Single-row footer or three-column footer.' },
      { name: 'name', type: 'string', description: 'Brand name in the default brand slot.' },
      { name: 'tagline', type: 'string', description: 'Second line under the name.' },
      { name: 'links', type: '{ label: string; href: string; external?: boolean }[]', default: '[]', description: 'Compact variant link row.' },
      { name: 'groups', type: '{ title: string; links: FooterLink[] }[]', default: '[]', description: 'Full variant titled link columns.' },
    ],
    notes: [
      'Slots: brand, actions (under the brand block) and media (full variant left column).',
      'Inherits the dark header/footer bar colours in both themes.',
    ],
  },
  {
    slug: 'g-hero',
    kind: 'component',
    name: 'g-hero',
    group: 'Layout',
    description: 'Landing hero block: dashed title panel, top pattern strip, description, actions and visual slots.',
    install: install('@graficos/g-hero'),
    importCode: `import '@graficos/g-hero/style.css'
import { GHero } from '@graficos/g-hero'`,
    demo: HeroDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GHero
  eyebrow="@graficos/nuxt-comments"
  title="Threaded comments for Nuxt 4"
  description="Embeddable, unstyled comments backed by Cloudflare D1."
>
  <template #actions>
    <GButton href="/docs">Read the docs</GButton>
    <GButton href="/docs/api" variant="dashed">Server API</GButton>
  </template>
  <template #visual>
    <img src="/illustration.svg" alt="" />
  </template>
</GHero>`,
      },
    ],
    props: [
      { name: 'eyebrow', type: 'string', description: 'Small uppercase label above the title.' },
      { name: 'title', type: 'string', description: 'Default title inside the dashed panel (Montserrat 900 italic).' },
      { name: 'description', type: 'string', description: 'Mono paragraph below the panel.' },
      { name: 'pattern', type: 'boolean', default: 'true', description: 'Renders the 0.5rem hatched strip along the top edge.' },
    ],
    notes: [
      'Slots: title (replaces default title, panel stays), actions (button row) and visual (right column; two-column layout from 1024px).',
      'Bundles @graficos/g-dashed-box and @graficos/g-pattern-edges styles.',
    ],
  },
  {
    slug: 'g-pattern-edges',
    kind: 'component',
    name: 'g-pattern-edges',
    group: 'Layout',
    description: 'Hatched diagonal-stripe frame edges from the graficos.net hero panels.',
    install: install('@graficos/g-pattern-edges'),
    importCode: `import '@graficos/g-pattern-edges/style.css'
import { GPatternEdges } from '@graficos/g-pattern-edges'`,
    demo: PatternEdgesDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<div class="relative p-12">
  <GPatternEdges thickness="1.5em" class="opacity-20" />
  <h2>Content</h2>
</div>

<div class="relative h-2 overflow-hidden opacity-30">
  <GPatternEdges :sides="['top']" thickness="100%" />
</div>`,
      },
    ],
    props: [
      { name: 'thickness', type: 'string', default: "'12px'", description: 'Width/height of each edge bar.' },
      { name: 'sides', type: "('top' | 'right' | 'bottom' | 'left')[]", default: 'all four', description: 'Edges to render.' },
    ],
    notes: [
      'The component is absolutely positioned; give its parent position: relative. It is aria-hidden and ignores pointer events.',
      'Edges use background-attachment: fixed; set --g-pattern-edges-attachment: scroll to anchor the stripes to the element.',
    ],
  },
  {
    slug: 'g-section-title',
    kind: 'component',
    name: 'g-section-title',
    group: 'Layout',
    description: 'Dashed section title block with optional subtitle and hatched pattern footer.',
    install: install('@graficos/g-section-title'),
    importCode: `import '@graficos/g-section-title/style.css'
import { GSectionTitle } from '@graficos/g-section-title'`,
    demo: SectionTitleDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GSectionTitle title="GRAFICOZZ" subtitle="Curated news in web development." />

<GSectionTitle>
  <p class="eyebrow">Topic</p>
  <h1>Design systems</h1>
  <template #subtitle>
    <p>Everything tagged with design systems.</p>
  </template>
</GSectionTitle>`,
      },
    ],
    props: [
      { name: 'title', type: 'string', description: 'Default heading when the default slot is empty.' },
      { name: 'subtitle', type: 'string', description: 'Default subtitle text when the subtitle slot is empty.' },
    ],
    notes: [
      'Slots: default (custom heading markup) and subtitle.',
      'Uses a per-instance SVG pattern id so multiple section titles can render on one page.',
    ],
  },

  // Templates
  {
    slug: 'g-docs-layout',
    kind: 'component',
    name: 'g-docs-layout',
    group: 'Templates',
    description: 'Documentation layout template: collapsible sidebar, article column, optional aside (TOC) and mobile drawer.',
    install: install('@graficos/g-docs-layout'),
    importCode: `import '@graficos/g-docs-layout/style.css'
import { GDocsLayout } from '@graficos/g-docs-layout'`,
    demo: DocsLayoutDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GDocsLayout>
  <template #brand><a href="/">nuxt-comments</a></template>
  <template #sidebar-top><button>Search</button></template>
  <template #sidebar>
    <nav>
      <ul>
        <li><a href="/docs" aria-current="page">Introduction</a></li>
        <li><a href="/docs/configuration">Configuration</a></li>
      </ul>
    </nav>
  </template>
  <template #sidebar-footer><!-- GitHub, theme toggle --></template>
  <template #mobile-actions><button aria-label="Search">Search</button></template>

  <article>
    <h1>Introduction</h1>
    <p>...</p>
  </article>

  <template #aside>
    <nav aria-label="On this page"><a href="#usage">Usage</a></nav>
  </template>
</GDocsLayout>`,
      },
    ],
    notes: [
      'Slots: brand, sidebar-top, sidebar, sidebar-footer, mobile-actions (mobile header and collapsed tray), default (article) and aside (TOC).',
      'Desktop collapse button hides the sidebar and shows a floating expand button; Escape expands it.',
      'Below 768px the sidebar becomes a drawer opened from the sticky mobile header; closes on backdrop, Escape, close button or link click.',
      'Content is capped at 900px (768-1279px) and 1172px (1280px+); with an aside the grid is minmax(0, 1fr) 268px at 1280px+. Below 768px the aside renders above the article.',
      'The nuxt-comments docs uses this template with Docus content navigation, TOC and search in the slots.',
    ],
  },
  {
    slug: 'g-page-layout',
    kind: 'component',
    name: 'g-page-layout',
    group: 'Templates',
    description: 'Page layout template: header, contained or full-width main, and footer slots in a full-height flex column.',
    install: install('@graficos/g-page-layout'),
    importCode: `import '@graficos/g-page-layout/style.css'
import { GPageLayout } from '@graficos/g-page-layout'`,
    demo: PageLayoutDemo,
    examples: [
      {
        title: 'Quick start',
        code: `<GPageLayout>
  <template #header>
    <GHeader :links="links" />
  </template>

  <h1>Page content</h1>

  <template #footer>
    <GFooter name="Paul Melero" tagline="human | engineer" :links="footerLinks" />
  </template>
</GPageLayout>`,
      },
      {
        title: 'Full-bleed page',
        code: `<GPageLayout container="full">
  <GHero ... />
</GPageLayout>`,
      },
    ],
    props: [
      { name: 'container', type: "'contained' | 'full'", default: "'contained'", description: 'Centers and pads the main content (max 80rem) or lets it span the full width.' },
    ],
    notes: ['Slots: header, default (inside main) and footer. Slot wrappers are plain divs so landmarks come from GHeader/GFooter.'],
  },
]
