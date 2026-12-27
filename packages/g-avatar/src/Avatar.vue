<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'GAvatar' })

const props = withDefaults(
  defineProps<{
    src?: string
    alt?: string
    name?: string
  }>(),
  {
    alt: '',
  }
)

const initial = computed(() => (props.name ?? '').trim().charAt(0).toUpperCase() || '?')
</script>

<template>
  <img
    v-if="src"
    class="g-avatar"
    :src="src"
    :alt="alt"
    loading="lazy"
    decoding="async"
    referrerpolicy="no-referrer"
  />
  <span v-else class="g-avatar" aria-hidden="true">{{ initial }}</span>
</template>
