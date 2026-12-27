<script setup lang="ts">
import { GAvatar } from '@graficos/g-avatar'
</script>

<template>
  <div class="demo-row">
    <div class="demo-item">
      <span class="demo-label">Image</span>
      <GAvatar src="/avatar.jpg" alt="Paul Melero" name="Paul Melero" />
    </div>
    <div class="demo-item">
      <span class="demo-label">Initial</span>
      <GAvatar name="Mara" />
    </div>
    <div class="demo-item">
      <span class="demo-label">Large</span>
      <GAvatar name="Priya" style="--g-avatar-size: 3rem" />
    </div>
    <div class="demo-item">
      <span class="demo-label">Empty name</span>
      <GAvatar />
    </div>
  </div>
</template>
