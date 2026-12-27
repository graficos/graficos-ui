<script setup lang="ts">
defineOptions({ name: 'GDashedBox' })

withDefaults(
  defineProps<{
    as?: string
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
