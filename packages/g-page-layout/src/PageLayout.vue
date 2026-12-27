<script setup lang="ts">
defineOptions({ name: 'GPageLayout' })

withDefaults(
  defineProps<{
    container?: 'contained' | 'full'
  }>(),
  {
    container: 'contained',
  }
)
</script>

<template>
  <div class="g-page-layout">
    <div v-if="$slots.header" class="g-page-layout__header">
      <slot name="header" />
    </div>
    <main class="g-page-layout__main" :class="`g-page-layout__main--${container}`">
      <slot />
    </main>
    <div v-if="$slots.footer" class="g-page-layout__footer">
      <slot name="footer" />
    </div>
  </div>
</template>
