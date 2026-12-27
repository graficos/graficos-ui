<script setup lang="ts">
import { GFooter } from '@graficos/g-footer'
import { GLogo } from '@graficos/g-logo'
import { GThemeSwitcher } from '@graficos/g-theme-switcher'

const links = [
  { label: 'graficos.net', href: 'https://graficos.net', external: true },
  { label: 'GitHub', href: 'https://github.com/graficos/nuxt-comments', external: true },
  { label: 'Docs', href: '#/g-footer' },
]

const groups = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: '#/g-footer' },
      { label: 'Contact', href: '#/g-footer' },
      { label: 'Privacy', href: '#/g-footer' },
    ],
  },
  {
    title: 'Sharing',
    links: [
      { label: 'Blog', href: '#/g-footer' },
      { label: 'Collections', href: '#/g-footer' },
      { label: 'Topics', href: '#/g-footer' },
    ],
  },
]
</script>

<template>
  <div class="demo-stack">
    <div class="demo-stack demo-stack--tight">
      <span class="demo-label">Compact (nuxt-comments docs)</span>
      <GFooter name="Paul Melero" tagline="human | engineer" :links="links" />
    </div>
    <div class="demo-stack demo-stack--tight">
      <span class="demo-label">Full (graficos.net)</span>
      <GFooter
        variant="full"
        name="Paul Melero"
        tagline="human | engineer"
        :groups="groups"
      >
        <template #media>
          <GLogo style="height: 2.5rem; color: var(--g-color-often-orange)" />
        </template>
        <template #actions>
          <GThemeSwitcher />
        </template>
      </GFooter>
    </div>
  </div>
</template>
