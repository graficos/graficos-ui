<script setup lang="ts">
import { GSectionTitle } from '@graficos/g-section-title'
</script>

<template>
  <div class="demo-stack">
    <GSectionTitle title="GRAFICOZZ" subtitle="Curated news in web development, drops of cool links curated by hand." />
    <GSectionTitle>
      <p class="demo-eyebrow" style="margin-bottom: 0.5rem">Topic</p>
      <h2 style="margin: 0; font-size: 1.5rem">Design systems</h2>
      <template #subtitle>
        <p>Everything tagged with design systems.</p>
      </template>
    </GSectionTitle>
  </div>
</template>
