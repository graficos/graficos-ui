<script setup lang="ts">
import { GButton } from '@graficos/g-button'
import { GDashedBox } from '@graficos/g-dashed-box'
import { GHero } from '@graficos/g-hero'
import { GSectionTitle } from '@graficos/g-section-title'
import CodeBlock from '../components/CodeBlock.vue'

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

    <h1>Hello graficos.net</h1>

    <template #footer>
      <GFooter name="Paul Melero" tagline="human | engineer" />
    </template>
  </GPageLayout>
</template>`
</script>

<template>
  <div class="home">
    <GHero
      eyebrow="Open source · MIT"
      title="The graficos.net design system"
      description="Vue 3 + TS atoms, blocks, templates and design tokens extracted from graficos.net and the nuxt-comments docs — published as standalone @graficos/g-* packages."
    >
      <template #actions>
        <GButton href="#/introduction">Read the introduction</GButton>
        <GButton href="#/g-button" variant="dashed">Browse components</GButton>
      </template>
    </GHero>

    <div class="home__body">
      <GDashedBox class="home-statement">
        <p class="home-statement__eyebrow">Open source, personal first</p>
        <p class="home-statement__text">
          g-* is open source and MIT licensed — read it, learn from it, reuse it. It is built
          and maintained primarily for personal use across the graficos.net sites: graficos.net,
          the nuxt-comments docs and upcoming projects. It is not a general-purpose library with
          an outside support or stability commitment; the API evolves with those sites.
        </p>
        <a class="home-statement__link" href="#/introduction">More in the introduction →</a>
      </GDashedBox>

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
    </div>
  </div>
</template>

<style scoped>
.home__body {
  display: flex;
  flex-direction: column;
  padding: 2.5rem clamp(1.25rem, 4vw, 3.5rem) 4rem;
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

.home-quickstart {
  display: grid;
  gap: 0.75rem;
  margin-top: 1.25rem;
}
</style>
