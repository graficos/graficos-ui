<script setup lang="ts">
import type { Component } from 'vue'
import type { FooterGroup, FooterLink } from './types'

defineOptions({ name: 'GFooter' })

withDefaults(
  defineProps<{
    variant?: 'compact' | 'full'
    name?: string
    tagline?: string
    links?: FooterLink[]
    groups?: FooterGroup[]
    linkComponent?: string | Component
  }>(),
  {
    variant: 'compact',
    links: () => [],
    groups: () => [],
    linkComponent: 'a',
  }
)
</script>

<template>
  <footer class="g-footer" :class="`g-footer--${variant}`">
    <div v-if="variant === 'compact'" class="g-footer__inner g-footer__inner--compact">
      <div class="g-footer__brand">
        <slot name="brand">
          <p v-if="name" class="g-footer__name">{{ name }}</p>
          <p v-if="tagline" class="g-footer__tagline">{{ tagline }}</p>
        </slot>
        <div v-if="$slots.actions" class="g-footer__actions">
          <slot name="actions" />
        </div>
      </div>

      <nav v-if="links.length" class="g-footer__links" aria-label="Footer">
        <component
          :is="linkComponent"
          v-for="link in links"
          :key="link.href"
          class="g-footer__link"
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
        >{{ link.label }}</component>
      </nav>
    </div>

    <div v-else class="g-footer__inner g-footer__inner--full">
      <div v-if="$slots.media" class="g-footer__media">
        <slot name="media" />
      </div>

      <div class="g-footer__brand g-footer__brand--full">
        <slot name="brand">
          <p v-if="name" class="g-footer__name g-footer__name--full">{{ name }}</p>
          <p v-if="tagline" class="g-footer__tagline">{{ tagline }}</p>
        </slot>
        <div v-if="$slots.actions" class="g-footer__actions">
          <slot name="actions" />
        </div>
      </div>

      <div v-if="groups.length" class="g-footer__groups">
        <nav v-for="group in groups" :key="group.title" class="g-footer__group" :aria-label="group.title">
          <h2 class="g-footer__group-title">{{ group.title }}</h2>
          <ul class="g-footer__group-list">
            <li v-for="link in group.links" :key="link.href">
              <component
                :is="linkComponent"
                class="g-footer__link"
                :href="link.href"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noopener noreferrer' : undefined"
              >{{ link.label }}</component>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </footer>
</template>
