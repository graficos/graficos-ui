<script setup lang="ts">
import type { Component } from 'vue'
import type { BreadcrumbItem } from './types'

defineOptions({ name: 'GBreadcrumb' })

withDefaults(
  defineProps<{
    items: BreadcrumbItem[]
    ariaLabel?: string
    linkComponent?: string | Component
  }>(),
  {
    ariaLabel: 'Breadcrumb',
    linkComponent: 'a',
  }
)
</script>

<template>
  <nav class="g-breadcrumb" :aria-label="ariaLabel">
    <ol class="g-breadcrumb__list">
      <li v-for="(item, index) in items" :key="`${item.href ?? 'current'}-${index}`" class="g-breadcrumb__item">
        <component :is="linkComponent" v-if="item.href" :href="item.href" class="g-breadcrumb__link">
          {{ item.label }}
        </component>
        <span v-else class="g-breadcrumb__current" aria-current="page">{{ item.label }}</span>
        <span v-if="index < items.length - 1" class="g-breadcrumb__separator" aria-hidden="true">&gt;</span>
      </li>
    </ol>
  </nav>
</template>
