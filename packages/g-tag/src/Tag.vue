<script setup lang="ts">
defineOptions({ name: 'GTag' })

withDefaults(
  defineProps<{
    href?: string
    variant?: 'outline' | 'solid'
  }>(),
  {
    variant: 'outline',
  }
)
</script>

<template>
  <component :is="href ? 'a' : 'span'" class="g-tag" :class="`g-tag--${variant}`" :href="href">
    <slot />
  </component>
</template>
