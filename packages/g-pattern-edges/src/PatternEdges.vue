<script setup lang="ts">
import type { PatternEdge } from './types'

defineOptions({ name: 'GPatternEdges' })

withDefaults(
  defineProps<{
    thickness?: string
    sides?: PatternEdge[]
  }>(),
  {
    thickness: '12px',
    sides: () => ['top', 'right', 'bottom', 'left'],
  }
)
</script>

<template>
  <div class="g-pattern-edges" aria-hidden="true">
    <span
      v-for="side in sides"
      :key="side"
      class="g-pattern-edges__edge"
      :class="`g-pattern-edges__edge--${side}`"
      :style="side === 'top' || side === 'bottom' ? { height: thickness } : { width: thickness }"
    />
  </div>
</template>
