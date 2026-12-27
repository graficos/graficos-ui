<script setup lang="ts">
import { GDashedBox } from '@graficos/g-dashed-box'
import { GPatternEdges } from '@graficos/g-pattern-edges'

defineOptions({ name: 'GHero' })

withDefaults(
  defineProps<{
    eyebrow?: string
    title?: string
    description?: string
    pattern?: boolean
  }>(),
  {
    pattern: true,
  }
)
</script>

<template>
  <section class="g-hero">
    <GPatternEdges v-if="pattern" :sides="['top']" thickness="0.5rem" class="g-hero__pattern" />

    <div class="g-hero__inner" :class="{ 'g-hero__inner--split': $slots.visual }">
      <div class="g-hero__content">
        <GDashedBox class="g-hero__panel">
          <p v-if="eyebrow" class="g-hero__eyebrow">{{ eyebrow }}</p>
          <slot name="title">
            <h1 v-if="title" class="g-hero__title">{{ title }}</h1>
          </slot>
        </GDashedBox>
        <p v-if="description" class="g-hero__description">{{ description }}</p>
        <div v-if="$slots.actions" class="g-hero__actions">
          <slot name="actions" />
        </div>
      </div>

      <div v-if="$slots.visual" class="g-hero__visual">
        <slot name="visual" />
      </div>
    </div>
  </section>
</template>
