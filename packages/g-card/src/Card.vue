<script setup lang="ts">
import type { Component } from 'vue'
defineOptions({ name: 'GCard' })

withDefaults(
  defineProps<{
    as?: string | Component
  }>(),
  {
    as: 'article',
  }
)
</script>

<template>
  <component :is="as" class="g-card">
    <slot />
  </component>
</template>
