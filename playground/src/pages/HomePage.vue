<script setup lang="ts">
import { GButton } from '@graficos/g-button'
import { GCard } from '@graficos/g-card'
import { GDashedBox } from '@graficos/g-dashed-box'
import { GHero } from '@graficos/g-hero'
import { GLogo } from '@graficos/g-logo'
import { GSectionTitle } from '@graficos/g-section-title'
import { GTag } from '@graficos/g-tag'
import CodeBlock from '../components/CodeBlock.vue'
import CreditsSection from '../components/CreditsSection.vue'

const pillars = [
  {
    name: 'Foundations',
    count: '1 package',
    href: '#/g-theme',
    example: 'g-theme',
    text: 'Palette, fonts and semantic colours as CSS custom properties.',
  },
  {
    name: 'Atoms',
    count: '11 packages',
    href: '#/g-button',
    example: 'g-button · g-card · g-tag',
    text: 'Buttons, cards, tags, links, dates, logo, patterns and the theme switcher.',
  },
  {
    name: 'Blocks',
    count: '4 packages',
    href: '#/g-header',
    example: 'g-header · g-footer · g-hero · g-section-title',
    text: 'Header, footer, hero and section title composed from the atoms.',
  },
  {
    name: 'Templates',
    count: '2 packages',
    href: '#/g-page-layout',
    example: 'g-page-layout · g-docs-layout',
    text: 'Page and documentation layouts ready for complete screens.',
  },
]

const installCode = 'pnpm add @graficos/g-page-layout @graficos/g-header @graficos/g-footer @graficos/g-theme'

const usageCode = `<script setup lang="ts">
import '@graficos/g-theme/style.css'
import '@graficos/g-page-layout/style.css'
import '@graficos/g-header/style.css'
import '@graficos/g-footer/style.css'
import { GPageLayout } from '@graficos/g-page-layout'
import { GHeader } from '@graficos/g-header'
import { GFooter } from '@graficos/g-footer'

const links = [{ label: 'Blog', href: '/blog', active: true }]
<\/script>

<template>
  <GPageLayout>
    <template #header>
      <GHeader :links="links" />
    </template>

    <h1>Hello Graficos</h1>

    <template #footer>
      <GFooter name="Paul Melero" tagline="human | engineer" />
    </template>
  </GPageLayout>
</template>`
</script>

<template>
  <div class="home">
    <GHero
      eyebrow="Open source · MIT · Vue 3"
      title="The graficos design system"
      description="Atoms, blocks, templates and design tokens extracted from graficos.net and the nuxt-comments docs — published as standalone @graficos/g-* packages."
    >
      <template #actions>
        <GButton href="#/introduction">Read the introduction</GButton>
        <GButton href="#/g-button" variant="dashed">Browse components</GButton>
      </template>
      <template #visual>
        <GDashedBox class="home-preview">
          <div class="home-preview__head">
            <GLogo style="height: 1.5rem; color: var(--g-color-often-orange)" />
            <GTag variant="solid">v0.1.0</GTag>
          </div>
          <dl class="home-preview__stats">
            <div>
              <dt>Packages</dt>
              <dd>18 standalone packages</dd>
            </div>
            <div>
              <dt>Composition</dt>
              <dd>1 theme · 11 atoms · 4 blocks · 2 templates</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>Vue 3 + TypeScript, one framework only</dd>
            </div>
          </dl>
          <p class="home-preview__note">Open source under MIT, built for Graficos sites first.</p>
        </GDashedBox>
      </template>
    </GHero>

    <div class="home__body">
      <GDashedBox class="home-statement">
        <p class="home-statement__eyebrow">Open source, personal first</p>
        <p class="home-statement__text">
          g-* is open source and MIT licensed — read it, learn from it, reuse it. It is built
          and maintained primarily for personal use across Graficos sites: graficos.net, the
          nuxt-comments docs and upcoming projects. It is not a general-purpose library with
          an outside support or stability commitment; the API evolves with those sites.
        </p>
        <a class="home-statement__link" href="#/introduction">More in the introduction →</a>
      </GDashedBox>

      <section class="home-section">
        <GSectionTitle
          title="What's inside"
          subtitle="Grouped like daisyUI's docs: Actions, Data display, Navigation and Layout, plus Foundations and Templates."
        />
        <div class="home-pillars">
          <GCard v-for="pillar in pillars" :key="pillar.name" class="home-pillar">
            <div class="home-pillar__head">
              <h3 class="home-pillar__name">{{ pillar.name }}</h3>
              <GTag>{{ pillar.count }}</GTag>
            </div>
            <p class="home-pillar__text">{{ pillar.text }}</p>
            <p class="home-pillar__example">{{ pillar.example }}</p>
            <a class="home-pillar__link" :href="pillar.href">Browse {{ pillar.name.toLowerCase() }} →</a>
          </GCard>
        </div>
      </section>

      <section class="home-section">
        <GSectionTitle
          title="Quick start"
          subtitle="Every package is installed on its own and ships its own CSS."
        />
        <div class="home-quickstart">
          <CodeBlock :code="installCode" label="Install" />
          <CodeBlock :code="usageCode" label="Use" />
        </div>
      </section>

      <CreditsSection />

      <footer class="home__footer">
        <p>
          <a href="#/introduction">Introduction</a> ·
          <a href="https://github.com/graficos/graficos-ui" target="_blank" rel="noopener noreferrer">GitHub</a> ·
          <a href="https://graficos.net" target="_blank" rel="noopener noreferrer">graficos.net</a>
        </p>
        <p>MIT License · built for Graficos sites</p>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.home__body {
  display: flex;
  flex-direction: column;
  padding: 2.5rem clamp(1.25rem, 4vw, 3.5rem) 4rem;
}

.home-preview {
  padding: 1.5rem;
}

.home-preview__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.home-preview__stats {
  display: grid;
  gap: 0.85rem;
  margin: 0;
}

.home-preview__stats div {
  display: grid;
  gap: 0.15rem;
}

.home-preview__stats dt {
  font-family: var(--g-font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--g-text-muted);
}

.home-preview__stats dd {
  margin: 0;
  font-family: var(--g-font-mono);
  font-size: 0.88rem;
  color: var(--g-text);
}

.home-preview__note {
  margin: 1.25rem 0 0;
  padding-top: 0.9rem;
  border-top: 1px dashed var(--g-accent);
  font-family: var(--g-font-mono);
  font-size: 0.75rem;
  color: var(--g-text-muted);
}

.home-statement {
  padding: 1.35rem 1.5rem;
}

.home-statement__eyebrow {
  margin: 0 0 0.5rem;
  font-family: var(--g-font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--g-link);
}

.home-statement__text {
  max-width: 72ch;
  margin: 0;
  color: var(--g-text);
  font-size: 0.94rem;
  line-height: 1.65;
}

.home-statement__link {
  display: inline-block;
  margin-top: 0.8rem;
  font-family: var(--g-font-mono);
  font-size: 0.78rem;
  color: var(--g-link);
  text-decoration: none;
}

.home-statement__link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.home-section {
  margin-top: 3rem;
}

.home-pillars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1rem;
  margin-top: 1.25rem;
}

.home-pillar {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 1.2rem;
}

.home-pillar__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.home-pillar__name {
  margin: 0;
  font-family: var(--g-font-display);
  font-size: 1.35rem;
  font-style: italic;
  font-weight: 900;
  line-height: 1.15;
}

.home-pillar__text {
  margin: 0;
  color: var(--g-text-muted);
  font-size: 0.88rem;
  line-height: 1.55;
}

.home-pillar__example {
  margin: 0;
  font-family: var(--g-font-mono);
  font-size: 0.72rem;
  line-height: 1.6;
  color: var(--g-text-muted);
}

.home-pillar__link {
  margin-top: auto;
  padding-top: 0.4rem;
  font-family: var(--g-font-mono);
  font-size: 0.78rem;
  color: var(--g-link);
  text-decoration: none;
}

.home-pillar__link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.home-quickstart {
  display: grid;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.home__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  margin-top: 3rem;
  padding-top: 1.25rem;
  border-top: 1px dashed var(--g-border);
  font-family: var(--g-font-mono);
  font-size: 0.75rem;
  color: var(--g-text-muted);
}

.home__footer p {
  margin: 0;
}

.home__footer a {
  color: var(--g-text-muted);
  text-decoration: none;
}

.home__footer a:hover {
  color: var(--g-link);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
