<script setup lang="ts">
import type { Component } from 'vue'

defineOptions({ name: 'GDashedBox' })

withDefaults(
  defineProps<{
    as?: string | Component
  }>(),
  {
    as: 'div',
  }
)
</script>

<template>
  <component :is="as" class="g-dashed-box">
    <slot />
  </component>
</template>
