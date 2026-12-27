<script setup lang="ts">
import { GCard } from '@graficos/g-card'
import { GTag } from '@graficos/g-tag'
import { GTime } from '@graficos/g-time'
</script>

<template>
  <div class="demo-grid">
    <GCard>
      <h3 class="demo-card__title">Designing a component library</h3>
      <p class="demo-card__meta"><GTime date="2026-12-27" /></p>
      <p class="demo-card__text">
        Notes on extracting the graficos.net and nuxt-comments UI into standalone packages.
      </p>
      <div class="demo-row demo-row--tight">
        <GTag href="#/g-card">design systems</GTag>
        <GTag href="#/g-card">vue</GTag>
      </div>
    </GCard>
    <GCard>
      <h3 class="demo-card__title">Collection card</h3>
      <p class="demo-card__text">
        Cards pair with dashed boxes, tags and dates.
      </p>
      <GTag variant="solid">Collection</GTag>
    </GCard>
  </div>
</template>
