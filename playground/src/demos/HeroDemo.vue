<script setup lang="ts">
import { GButton } from '@graficos/g-button'
import { GDashedBox } from '@graficos/g-dashed-box'
import { GHero } from '@graficos/g-hero'
</script>

<template>
  <div class="demo-hero-surface">
    <GHero
      eyebrow="@graficos/nuxt-comments"
      title="Threaded comments for Nuxt 4"
      description="Embeddable, unstyled comments backed by Cloudflare D1 and authenticated through your app's Better Auth setup."
    >
      <template #actions>
        <GButton href="#/g-hero">Read the docs</GButton>
        <GButton href="#/g-hero" variant="dashed">Server API</GButton>
      </template>
      <template #visual>
        <GDashedBox class="demo-hero-visual">
          <p class="demo-card__title">Visual slot</p>
          <p class="demo-card__text">Put a demo, screenshot or illustration in the right column.</p>
        </GDashedBox>
      </template>
    </GHero>
  </div>
</template>
