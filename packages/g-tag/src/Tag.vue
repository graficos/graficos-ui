<script setup lang="ts">
import type { Component } from 'vue'

defineOptions({ name: 'GTag' })

withDefaults(
  defineProps<{
    href?: string
    variant?: 'outline' | 'solid'
    linkComponent?: string | Component
  }>(),
  {
    variant: 'outline',
    linkComponent: 'a',
  }
)
</script>

<template>
  <component :is="href ? linkComponent : 'span'" class="g-tag" :class="`g-tag--${variant}`" :href="href">
    <slot />
  </component>
</template>
