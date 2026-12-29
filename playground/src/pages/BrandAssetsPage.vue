<script setup lang="ts">
import { GButton } from '@graficos/g-button'
import { GCard } from '@graficos/g-card'
import { GDashedBox } from '@graficos/g-dashed-box'

const palette = [
  ['often-orange', '#FF714E', 'Buttons, badges and the mark. --g-accent'],
  ['corbeau', '#13131C', 'Text on light surfaces. --g-text in light mode'],
  ['blue-graphite', '#3A383F', 'Header bar in light mode. --g-header-bg'],
  ['dark-ages', '#9698A3', 'Muted text in dark mode. --g-text-muted'],
  ['lush-aqua', '#004466', 'Links in light mode. --g-link'],
  ['perfect-white', '#F0EEEE', 'Text on dark surfaces. --g-text in dark mode'],
  ['white', '#FFFFFF', 'Elevated surfaces. --g-bg-elevated'],
] as const

const marks = [
  { name: 'graficos-mark.svg', fill: 'often-orange', dark: false, note: 'Primary mark' },
  { name: 'graficos-mark-mono.svg', fill: 'corbeau', dark: false, note: 'Mono for light backgrounds' },
  { name: 'graficos-mark-white.svg', fill: 'perfect-white', dark: true, note: 'Reversed for dark surfaces' },
] as const

const wordmarks = [
  { name: 'graficos-wordmark.svg', fill: 'corbeau', dark: false },
  { name: 'graficos-wordmark-white.svg', fill: 'perfect-white', dark: true },
] as const

const assets = [
  { file: '/brand/avatar.png', name: 'avatar.png', detail: '460×460 PNG. GitHub profile avatar on a transparent background.' },
  { file: '/brand/og-image.png', name: 'og-image.png', detail: '1200×630 PNG. Open Graph card for ui.graficos.net.' },
  { file: '/apple-touch-icon.png', name: 'apple-touch-icon.png', detail: '180×180 PNG with a corbeau background.' },
  { file: '/favicon.svg', name: 'favicon.svg', detail: 'SVG favicon (the mark)' },
  { file: '/favicon-96x96.png', name: 'favicon-96x96.png', detail: '96×96 PNG favicon' },
  { file: '/favicon.ico', name: 'favicon.ico', detail: '16/32/48 ICO favicon' },
  { file: '/safari-pinned-tab.svg', name: 'safari-pinned-tab.svg', detail: 'Safari pinned-tab mask icon. Safari applies the theme colour.' },
  { file: '/site.webmanifest', name: 'site.webmanifest', detail: 'PWA manifest. theme_color #FF714E, background_color #13131C.' },
] as const
</script>

<template>
  <div class="brand">
    <header class="brand__header">
      <p class="pg-eyebrow">Overview</p>
      <h1 class="pg-title">Brand assets</h1>
      <p class="pg-description">
        The graficos mark, wordmark, favicons and social images. Same shapes as the
        original logo, coloured with the @graficos/g-theme palette.
      </p>
    </header>

    <GDashedBox class="brand-statement">
      <p class="brand-statement__eyebrow">The original logo, recoloured</p>
      <p class="brand-statement__text">
        The mark and the wordmark keep their original shapes; the colours come from
        g-theme. <code>node scripts/brand-assets.mjs</code> regenerates every file, and
        <code>site.webmanifest</code> keeps <code>theme_color</code> equal to
        <code>--g-color-often-orange</code>.
      </p>
    </GDashedBox>

    <section class="brand-section">
      <h2 class="pg-section__title">The mark</h2>
      <div class="brand-grid">
        <figure v-for="mark in marks" :key="mark.name" class="brand-figure">
          <div class="brand-tile" :class="{ 'brand-tile--dark': mark.dark }">
            <img :src="`/brand/${mark.name}`" :alt="`The graficos mark in ${mark.fill}`" />
          </div>
          <figcaption>
            <a :href="`/brand/${mark.name}`" download>{{ mark.name }}</a>
            <span class="brand-figure__note">{{ mark.note }}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="brand-section">
      <h2 class="pg-section__title">The wordmark</h2>
      <div class="brand-stack">
        <figure v-for="wordmark in wordmarks" :key="wordmark.name" class="brand-figure">
          <div class="brand-tile brand-tile--wide" :class="{ 'brand-tile--dark': wordmark.dark }">
            <img :src="`/brand/${wordmark.name}`" :alt="`The graficos.net wordmark in ${wordmark.fill}`" />
          </div>
          <figcaption>
            <a :href="`/brand/${wordmark.name}`" download>{{ wordmark.name }}</a>
            <span class="brand-figure__note">for {{ wordmark.dark ? 'dark' : 'light' }} backgrounds</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="brand-section">
      <h2 class="pg-section__title">Palette</h2>
      <div class="brand-grid brand-grid--swatches">
        <GCard v-for="[token, hex, usage] in palette" :key="token" class="brand-swatch">
          <span class="brand-swatch__chip" :style="{ background: hex }" />
          <code class="brand-swatch__token">--g-color-{{ token }}</code>
          <code class="brand-swatch__hex">{{ hex }}</code>
          <p class="brand-swatch__usage">{{ usage }}</p>
        </GCard>
      </div>
    </section>

    <section class="brand-section">
      <h2 class="pg-section__title">Icons &amp; social</h2>
      <div class="brand-previews">
        <figure class="brand-figure brand-figure--og">
          <div class="brand-tile brand-tile--og">
            <img src="/brand/og-image.png" alt="The ui.graficos.net Open Graph card" />
          </div>
          <figcaption>
            <a href="/brand/og-image.png" download>og-image.png</a>
            <span class="brand-figure__note">1200×630, referenced by the og: meta tags</span>
          </figcaption>
        </figure>
        <figure class="brand-figure">
          <div class="brand-tile brand-tile--dark">
            <img class="brand-avatar" src="/brand/avatar.png" alt="The graficos GitHub avatar" />
          </div>
          <figcaption>
            <a href="/brand/avatar.png" download>avatar.png</a>
            <span class="brand-figure__note">same framing as the current GitHub avatar</span>
          </figcaption>
        </figure>
      </div>
      <table class="brand-table">
        <tbody>
          <tr v-for="asset in assets" :key="asset.file">
            <th scope="row"><a :href="asset.file" download>{{ asset.name }}</a></th>
            <td>{{ asset.detail }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="brand-section">
      <h2 class="pg-section__title">Download</h2>
      <div class="brand-download">
        <GButton href="/brand/graficos-brand-assets.zip" download>
          graficos-brand-assets.zip
        </GButton>
        <p class="brand-download__text">
          Every asset above, manifest.json with the file list and palette, and
          site.webmanifest with the PWA colours.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.brand {
  display: flex;
  flex-direction: column;
  max-width: 960px;
  padding: 2.5rem clamp(1.25rem, 4vw, 3.5rem) 4rem;
}

.brand__header {
  padding-bottom: 1.75rem;
  border-bottom: 1px dashed var(--g-border);
}

.brand-statement {
  margin-top: 2rem;
  padding: 1.35rem 1.5rem;
}

.brand-statement__eyebrow {
  margin: 0 0 0.5rem;
  font-family: var(--g-font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--g-link);
}

.brand-statement__text {
  margin: 0;
  color: var(--g-text);
  font-size: 0.94rem;
  line-height: 1.65;
}

.brand-section {
  margin-top: 2.75rem;
}

.brand-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1.25rem;
}

.brand-grid--swatches {
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
}

.brand-stack {
  display: grid;
  gap: 1rem;
  margin-top: 1.25rem;
}

.brand-figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.brand-figure figcaption {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  flex-wrap: wrap;
  font-family: var(--g-font-mono);
  font-size: 0.8rem;
}

.brand-figure figcaption a {
  color: var(--g-link);
}

.brand-figure__note {
  color: var(--g-text-muted);
  font-size: 0.75rem;
}

.brand-tile {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  padding: 1.5rem;
  border: 1px dashed var(--g-border-strong);
  border-radius: var(--g-radius);
  background: var(--g-color-perfect-white);
}

.brand-tile--wide {
  aspect-ratio: 747 / 229;
}

.brand-tile--dark {
  background: var(--g-color-corbeau);
}

.brand-tile--og {
  aspect-ratio: 1200 / 630;
  padding: 0;
  overflow: hidden;
}

.brand-tile img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.brand-tile--og img {
  object-fit: cover;
}

.brand-avatar {
  max-width: 7.5rem;
}

.brand-swatch {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem;
}

.brand-swatch__chip {
  width: 100%;
  height: 3rem;
  border: 1px dashed var(--g-border-strong);
  border-radius: var(--g-radius);
}

.brand-swatch__token {
  font-family: var(--g-font-mono);
  font-size: 0.78rem;
  color: var(--g-text);
}

.brand-swatch__hex {
  font-family: var(--g-font-mono);
  font-size: 0.78rem;
  color: var(--g-link);
}

.brand-swatch__usage {
  margin: 0;
  color: var(--g-text-muted);
  font-size: 0.8rem;
  line-height: 1.5;
}

.brand-previews {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 1rem;
  margin-top: 1.25rem;
}

@media (max-width: 767px) {
  .brand-previews {
    grid-template-columns: 1fr;
  }
}

.brand-table {
  width: 100%;
  margin-top: 1.25rem;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.brand-table th {
  text-align: left;
  font-family: var(--g-font-mono);
  font-weight: 600;
  font-size: 0.8rem;
  padding: 0.55rem 0.75rem 0.55rem 0;
  border-bottom: 1px dashed var(--g-border);
  white-space: nowrap;
}

.brand-table td {
  padding: 0.55rem 0;
  border-bottom: 1px dashed var(--g-border);
  color: var(--g-text-muted);
  line-height: 1.5;
}

.brand-table a {
  color: var(--g-link);
}

.brand-download {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
  margin-top: 1.25rem;
}

.brand-download__text {
  margin: 0;
  color: var(--g-text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
  max-width: 34rem;
}
</style>