<script setup lang="ts">
import { GButton } from '@graficos/g-button'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row">
      <div class="demo-item">
        <span class="demo-label">Solid md</span>
        <GButton>Read the docs</GButton>
      </div>
      <div class="demo-item">
        <span class="demo-label">Dashed md</span>
        <GButton variant="dashed">Server API</GButton>
      </div>
    </div>
    <div class="demo-row">
      <div class="demo-item">
        <span class="demo-label">Solid sm</span>
        <GButton size="sm">Continue with GitHub</GButton>
      </div>
      <div class="demo-item">
        <span class="demo-label">Dashed sm</span>
        <GButton variant="dashed" size="sm">Subscribe</GButton>
      </div>
      <div class="demo-item">
        <span class="demo-label">Disabled</span>
        <GButton disabled>Unavailable</GButton>
      </div>
    </div>
    <div class="demo-row">
      <div class="demo-item">
        <span class="demo-label">Link</span>
        <GButton href="https://graficos.net" variant="dashed">graficos.net</GButton>
      </div>
    </div>
  </div>
</template>
