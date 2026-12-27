<script setup lang="ts">
import { GLogo } from '@graficos/g-logo'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row demo-row--end">
      <GLogo style="height: 1rem" />
      <GLogo style="height: 1.5rem" />
      <GLogo style="height: 2.5rem" />
      <GLogo style="height: 4rem; color: var(--g-link)" />
    </div>
    <div class="demo-on-dark">
      <GLogo style="height: 2.5rem; color: var(--g-color-perfect-white)" />
      <GLogo style="height: 2.5rem; color: var(--g-color-often-orange)" />
    </div>
  </div>
</template>
