<script setup lang="ts">
import { computed, useId, useSlots } from 'vue'
import { GDashedBox } from '@graficos/g-dashed-box'

defineOptions({ name: 'GSectionTitle' })

const props = defineProps<{
  title?: string
  subtitle?: string
}>()

const slots = useSlots()
const patternId = `g-section-title-${useId()}`
const showSubtitle = computed(() => Boolean(slots.subtitle || props.subtitle))
</script>

<template>
  <GDashedBox class="g-section-title">
    <header class="g-section-title__header">
      <slot>
        <h2 v-if="title" class="g-section-title__title">{{ title }}</h2>
      </slot>
      <div v-if="showSubtitle" class="g-section-title__divider" aria-hidden="true" />
      <div v-if="showSubtitle" class="g-section-title__subtitle">
        <slot name="subtitle">
          <p v-if="subtitle" class="g-section-title__subtitle-text">{{ subtitle }}</p>
        </slot>
      </div>
    </header>

    <svg class="g-section-title__pattern" width="100%" aria-hidden="true">
      <defs>
        <pattern
          :id="patternId"
          x="0"
          y="0"
          width="100%"
          height="1em"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="8" x2="100%" y2="8" stroke-dasharray="8 4" stroke="var(--g-accent)" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="100%" :fill="`url(#${patternId})`" />
    </svg>
  </GDashedBox>
</template>
