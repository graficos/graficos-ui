<script setup lang="ts">
import { GDashedBox } from '@graficos/g-dashed-box'
</script>

<template>
  <div class="demo-stack">
    <GDashedBox class="demo-dashed-hero">
      <p class="demo-eyebrow">@graficos/nuxt-comments</p>
      <h3 class="demo-display">Threaded comments for Nuxt 4</h3>
    </GDashedBox>
    <div class="demo-grid demo-grid--three">
      <GDashedBox as="a" href="#/g-dashed-box" class="demo-dashed-link">
        <h4 class="demo-display demo-display--sm">Configuration</h4>
        <p class="demo-card__text">Module options, runtime config and env vars.</p>
      </GDashedBox>
      <GDashedBox as="a" href="#/g-dashed-box" class="demo-dashed-link">
        <h4 class="demo-display demo-display--sm">Authentication</h4>
        <p class="demo-card__text">Better Auth integration and providers.</p>
      </GDashedBox>
      <GDashedBox as="a" href="#/g-dashed-box" class="demo-dashed-link">
        <h4 class="demo-display demo-display--sm">Adapters</h4>
        <p class="demo-card__text">The CommentsStore boundary.</p>
      </GDashedBox>
    </div>
  </div>
</template>
