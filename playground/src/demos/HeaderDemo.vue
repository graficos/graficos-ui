<script setup lang="ts">
import { GHeader } from '@graficos/g-header'
import { GThemeSwitcher } from '@graficos/g-theme-switcher'

const links = [
  { label: 'Blog', href: '#/g-header', title: 'Blog', active: true },
  { label: 'Collections', href: '#/g-header', title: 'Collections' },
  { label: 'Topics', href: '#/g-header', title: 'Topics' },
  { label: 'Contact', href: '#/g-header', title: 'Contact' },
]
</script>

<template>
  <div class="demo-stack">
    <GHeader :links="links" :sticky="false">
      <template #actions>
        <GThemeSwitcher />
      </template>
    </GHeader>
    <p class="demo-card__text">
      Default brand logo, horizontal links from 768px, full-screen burger menu below.
      Resize the window to try the mobile menu.
    </p>
  </div>
</template>
