<script setup lang="ts">
defineOptions({ name: 'GCard' })

withDefaults(
  defineProps<{
    as?: string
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
