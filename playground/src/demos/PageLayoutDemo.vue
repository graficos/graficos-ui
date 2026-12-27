<script setup lang="ts">
import { GButton } from '@graficos/g-button'
import { GFooter } from '@graficos/g-footer'
import { GHeader } from '@graficos/g-header'
import { GPageLayout } from '@graficos/g-page-layout'

const links = [
  { label: 'Blog', href: '#/g-page-layout', active: true },
  { label: 'Collections', href: '#/g-page-layout' },
  { label: 'Topics', href: '#/g-page-layout' },
]

const footerLinks = [
  { label: 'graficos.net', href: 'https://graficos.net', external: true },
  { label: 'GitHub', href: 'https://github.com/graficos/graficos-ui', external: true },
]
</script>

<template>
  <div class="demo-template-frame demo-template-frame--page">
    <GPageLayout>
      <template #header>
        <GHeader :links="links" :sticky="false" />
      </template>

      <h2 class="demo-display demo-display--sm">Page content</h2>
      <p class="demo-card__text">
        The contained main column is capped at 80rem with vertical padding; the footer stays
        at the bottom because the layout is a full-height flex column.
      </p>
      <GButton href="#/g-page-layout" size="sm">Action</GButton>

      <template #footer>
        <GFooter name="Paul Melero" tagline="human | engineer" :links="footerLinks" />
      </template>
    </GPageLayout>
  </div>
</template>
