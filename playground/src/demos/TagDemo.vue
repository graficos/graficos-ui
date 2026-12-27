<script setup lang="ts">
import { GTag } from '@graficos/g-tag'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <GTag href="#/g-tag">Nuxt</GTag>
      <GTag href="#/g-tag">Cloudflare D1</GTag>
      <GTag href="#/g-tag">Better Auth</GTag>
      <GTag>Plain tag</GTag>
    </div>
    <div class="demo-row">
      <GTag variant="solid">Collection</GTag>
      <GTag variant="solid">Open source</GTag>
      <GTag variant="solid">Newsletter</GTag>
    </div>
  </div>
</template>
