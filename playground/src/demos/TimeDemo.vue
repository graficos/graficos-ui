<script setup lang="ts">
import { GTime } from '@graficos/g-time'
</script>

<template>
  <div class="demo-stack">
    <ul class="demo-list">
      <li>Default (en-GB): <GTime date="2026-12-27" /></li>
      <li>With time: <GTime date="2026-12-27T10:30:00Z" /></li>
      <li>Spanish: <GTime date="2026-12-27" locale="es-ES" /></li>
      <li>Empty: <GTime date="" /></li>
      <li>Invalid: <GTime date="not-a-date" /></li>
    </ul>
  </div>
</template>
