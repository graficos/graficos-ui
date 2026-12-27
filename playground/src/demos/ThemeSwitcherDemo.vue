<script setup lang="ts">
import { GThemeSwitcher, useColorMode } from '@graficos/g-theme-switcher'

const { preference, resolved } = useColorMode()
</script>

<template>
  <div class="demo-stack">
    <div class="demo-switcher-surface">
      <GThemeSwitcher />
      <GThemeSwitcher />
    </div>
    <p class="demo-mono">
      preference: <strong>{{ preference }}</strong> · resolved: <strong>{{ resolved }}</strong>
    </p>
    <p class="demo-card__text">Both switchers share state. Clicking any mode updates the whole page.</p>
  </div>
</template>
