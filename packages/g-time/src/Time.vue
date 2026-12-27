<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'GTime' })

const props = withDefaults(
  defineProps<{
    date?: string
    locale?: string
  }>(),
  {
    date: '',
    locale: 'en-GB',
  }
)

const formatted = computed(() => {
  if (!props.date) return ''
  const date = new Date(props.date)
  if (Number.isNaN(date.getTime())) return ''
  try {
    return new Intl.DateTimeFormat(props.locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  } catch (error) {
    console.error('Error formatting date', error)
    return ''
  }
})
</script>

<template>
  <time class="g-time" :datetime="date || undefined">{{ formatted }}</time>
</template>
