<script setup lang="ts">
import { GCard } from '@graficos/g-card'
import { GDashedBox } from '@graficos/g-dashed-box'
import { GTag } from '@graficos/g-tag'
import CodeBlock from '../components/CodeBlock.vue'
import CreditsSection from '../components/CreditsSection.vue'

const groups = [
  {
    name: 'Foundations',
    description: 'Design tokens and base page styles.',
    packages: [{ name: 'g-theme', href: '#/g-theme' }],
  },
  {
    name: 'Actions',
    description: 'Things the user can trigger.',
    packages: [
      { name: 'g-button', href: '#/g-button' },
      { name: 'g-theme-switcher', href: '#/g-theme-switcher' },
    ],
  },
  {
    name: 'Data input',
    description: 'Controls for choosing values.',
    packages: [{ name: 'g-select', href: '#/g-select' }],
  },
  {
    name: 'Data display',
    description: 'Surfaces, badges and content presentation.',
    packages: [
      { name: 'g-avatar', href: '#/g-avatar' },
      { name: 'g-card', href: '#/g-card' },
      { name: 'g-dashed-box', href: '#/g-dashed-box' },
      { name: 'g-logo', href: '#/g-logo' },
      { name: 'g-tag', href: '#/g-tag' },
      { name: 'g-time', href: '#/g-time' },
    ],
  },
  {
    name: 'Navigation',
    description: 'Moving around and linking out.',
    packages: [
      { name: 'g-breadcrumb', href: '#/g-breadcrumb' },
      { name: 'g-external-link', href: '#/g-external-link' },
      { name: 'g-header', href: '#/g-header' },
    ],
  },
  {
    name: 'Layout',
    description: 'Structural and decorative blocks.',
    packages: [
      { name: 'g-footer', href: '#/g-footer' },
      { name: 'g-hero', href: '#/g-hero' },
      { name: 'g-pattern-edges', href: '#/g-pattern-edges' },
      { name: 'g-section-title', href: '#/g-section-title' },
    ],
  },
  {
    name: 'Templates',
    description: 'Full-page layouts.',
    packages: [
      { name: 'g-docs-layout', href: '#/g-docs-layout' },
      { name: 'g-page-layout', href: '#/g-page-layout' },
    ],
  },
]

const principles = [
  ['Standalone packages', 'Every component, block and template has its own @graficos/g-* package, version, stylesheet and README. Install only what you use.'],
  ['Atoms, blocks and templates', 'Blocks compose atoms and bundle the atom CSS, so one install gives one working block. Page layouts are templates.'],
  ['Tokens, not a framework lock-in', 'Plain CSS with custom properties from @graficos/g-theme, so components work with or without Tailwind.'],
  ['One framework', 'Vue 3 + TypeScript only. We do not compile to multiple frameworks or share shadcn components.'],
  ['Playground over Storybook', 'A small Vite app showcases every package with live demos, install snippets, props and notes.'],
]

const usageCode = `pnpm add @graficos/g-button @graficos/g-theme

import '@graficos/g-theme/style.css'
import '@graficos/g-button/style.css'
import { GButton } from '@graficos/g-button'

<template>
  <GButton href="https://graficos.net">Read the blog</GButton>
</template>`
</script>

<template>
  <div class="intro">
    <header class="intro__header">
      <p class="pg-eyebrow">Overview</p>
      <h1 class="pg-title">Introduction</h1>
      <p class="pg-description">
        What g-* is, how the packages are organised and the ideas it is built on.
      </p>
    </header>

    <GDashedBox class="intro-statement">
      <p class="intro-statement__eyebrow">Open source, personal first</p>
      <p class="intro-statement__text">
        g-* is an open-source design system under the MIT license, created first and foremost
        for personal use across the graficos.net sites: graficos.net, the nuxt-comments docs and
        upcoming projects. You are welcome to read it, learn from it and reuse it, but it is
        not a general-purpose library with outside support or stability guarantees — it
        evolves with graficos.net's needs.
      </p>
    </GDashedBox>

    <section class="intro-section">
      <h2 class="pg-section__title">What is g-*?</h2>
      <p class="intro-text">
        g-* is the shared visual language of graficos.net and the nuxt-comments docs, extracted
        into 19 independent packages under the <code>@graficos</code> npm scope. Every package
        starts with <code>g-</code> and can be installed on its own: install the theme once,
        then any atom, block or template you need.
      </p>
      <CodeBlock :code="usageCode" label="Example" />
    </section>

    <section class="intro-section">
      <h2 class="pg-section__title">How the library is grouped</h2>
      <p class="intro-text">
        Components follow the way daisyUI organises its component docs — Actions, Data input,
        Data display, Navigation and Layout — with Foundations and Templates added for tokens
        and page layouts. Feedback and Mockup are left out until we have components for them.
      </p>
      <div class="intro-groups">
        <GCard v-for="group in groups" :key="group.name" class="intro-group">
          <div class="intro-group__head">
            <h3 class="intro-group__name">{{ group.name }}</h3>
            <GTag>{{ group.packages.length }} {{ group.packages.length === 1 ? 'package' : 'packages' }}</GTag>
          </div>
          <p class="intro-group__text">{{ group.description }}</p>
          <div class="intro-group__tags">
            <GTag v-for="pkg in group.packages" :key="pkg.name" :href="pkg.href">{{ pkg.name }}</GTag>
          </div>
        </GCard>
      </div>
    </section>

    <section class="intro-section">
      <h2 class="pg-section__title">Principles</h2>
      <ul class="intro-principles">
        <li v-for="[title, text] in principles" :key="title">
          <strong>{{ title }}</strong> — {{ text }}
        </li>
      </ul>
    </section>

    <CreditsSection />
  </div>
</template>

<style scoped>
.intro {
  display: flex;
  flex-direction: column;
  max-width: 960px;
  padding: 2.5rem clamp(1.25rem, 4vw, 3.5rem) 4rem;
}

.intro__header {
  padding-bottom: 1.75rem;
  border-bottom: 1px dashed var(--g-border);
}

.intro-statement {
  margin-top: 2rem;
  padding: 1.35rem 1.5rem;
}

.intro-statement__eyebrow {
  margin: 0 0 0.5rem;
  font-family: var(--g-font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--g-link);
}

.intro-statement__text {
  margin: 0;
  color: var(--g-text);
  font-size: 0.94rem;
  line-height: 1.65;
}

.intro-section {
  margin-top: 2.75rem;
}

.intro-text {
  margin: 0 0 1rem;
  color: var(--g-text-muted);
  font-size: 0.95rem;
  line-height: 1.7;
}

.intro-groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1rem;
  margin-top: 1.25rem;
}

.intro-group {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 1.2rem;
}

.intro-group__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.intro-group__name {
  margin: 0;
  font-family: var(--g-font-display);
  font-size: 1.3rem;
  font-style: italic;
  font-weight: 900;
  line-height: 1.15;
}

.intro-group__text {
  margin: 0;
  color: var(--g-text-muted);
  font-size: 0.88rem;
  line-height: 1.55;
}

.intro-group__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.25rem;
}

.intro-principles {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.intro-principles li {
  position: relative;
  padding-left: 1.25rem;
  color: var(--g-text-muted);
  font-size: 0.93rem;
  line-height: 1.6;
}

.intro-principles li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: var(--g-link);
  font-family: var(--g-font-mono);
}

.intro-principles strong {
  color: var(--g-text);
}
</style>
