<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import type { Component } from 'vue'
import { GLogo } from '@graficos/g-logo'
import type { HeaderLink } from './types'

defineOptions({ name: 'GHeader' })

const props = withDefaults(
  defineProps<{
    links?: HeaderLink[]
    mobileLinks?: HeaderLink[]
    sticky?: boolean
    linkComponent?: string | Component
  }>(),
  {
    links: () => [],
    mobileLinks: undefined,
    sticky: true,
    linkComponent: 'a',
  }
)

const resolvedMobileLinks = computed(() => props.mobileLinks ?? props.links)

const menuId = `g-header-menu-${useId()}`
const open = ref(false)
const shown = ref(false)
const menuEl = ref<HTMLElement | null>(null)
const burgerEl = ref<HTMLButtonElement | null>(null)
let scrollLocked = false
let previousOverflow = ''

function lockScroll() {
  if (scrollLocked || typeof document === 'undefined') return
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  scrollLocked = true
}

function unlockScroll() {
  if (!scrollLocked || typeof document === 'undefined') return
  document.body.style.overflow = previousOverflow
  scrollLocked = false
}

function close(returnFocus = false) {
  open.value = false
  if (returnFocus) nextTick(() => burgerEl.value?.focus())
}

function handleMenuClick(event: MouseEvent) {
  if ((event.target as HTMLElement | null)?.closest('a')) close()
}

function itemStyle(index: number) {
  return {
    transitionDelay: shown.value ? `${index * 100}ms` : '0ms',
    opacity: shown.value ? 1 : 0,
    transform: shown.value ? 'translateX(0)' : 'translateX(16px)',
  }
}

function actionsStyle() {
  return itemStyle(resolvedMobileLinks.value.length)
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) close(true)
}

watch(open, async (isOpen) => {
  if (typeof document === 'undefined') return
  if (isOpen) {
    lockScroll()
    document.addEventListener('keydown', handleKeydown)
    await nextTick()
    requestAnimationFrame(() => {
      shown.value = true
    })
    menuEl.value?.focus()
  } else {
    shown.value = false
    unlockScroll()
    document.removeEventListener('keydown', handleKeydown)
  }
})

onBeforeUnmount(() => {
  unlockScroll()
  if (typeof document !== 'undefined') document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="g-header" :class="{ 'g-header--sticky': sticky }">
    <div class="g-header__inner">
      <div class="g-header__brand">
        <slot name="brand">
          <component
            :is="linkComponent"
            class="g-header__logo"
            href="/"
            aria-label="Go to Home Page"
          >
            <GLogo label="graficos.net Logo" />
          </component>
        </slot>
      </div>

      <ul v-if="links.length" class="g-header__links">
        <li v-for="link in links" :key="link.href">
          <component
            :is="linkComponent"
            class="g-header__link"
            :class="{ 'g-header__link--active': link.active }"
            :href="link.href"
            :title="link.title ?? link.label"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            :aria-current="link.active ? 'page' : undefined"
          >
            {{ link.label }}
          </component>
        </li>
      </ul>

      <div class="g-header__right">
        <div v-if="$slots.actions" class="g-header__actions g-header__actions--desktop">
          <slot name="actions" :close="close" />
        </div>
        <button
          v-if="resolvedMobileLinks.length || $slots.actions"
          ref="burgerEl"
          type="button"
          class="g-header__burger"
          :class="{ 'g-header__burger--open': open }"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          :aria-expanded="open"
          :aria-controls="menuId"
          @click="open = !open"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </div>

    <Transition name="g-header-menu">
      <nav
        v-if="open"
        :id="menuId"
        ref="menuEl"
        class="g-header__menu"
        tabindex="-1"
        aria-label="Mobile navigation"
        @click="handleMenuClick"
      >
        <ul v-if="resolvedMobileLinks.length" class="g-header__menu-links">
          <li v-for="(link, index) in resolvedMobileLinks" :key="link.href" :style="itemStyle(index)">
            <component
              :is="linkComponent"
              class="g-header__menu-link"
              :class="{ 'g-header__menu-link--active': link.active }"
              :href="link.href"
              :title="link.title"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener noreferrer' : undefined"
              :aria-current="link.active ? 'page' : undefined"
              @click="close()"
            >
              {{ link.label }}
            </component>
          </li>
        </ul>
        <div
          v-if="$slots.actions"
          class="g-header__actions g-header__actions--mobile"
          :style="actionsStyle()"
        >
          <slot name="actions" :close="close" />
        </div>
      </nav>
    </Transition>
  </header>
</template>
