<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import { GLogo } from '@graficos/g-logo'
import type { HeaderLink } from './types'

defineOptions({ name: 'GHeader' })

withDefaults(
  defineProps<{
    links?: HeaderLink[]
    sticky?: boolean
  }>(),
  {
    links: () => [],
    sticky: true,
  }
)

const menuId = `g-header-menu-${useId()}`
const open = ref(false)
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

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) close(true)
}

watch(open, async (isOpen) => {
  if (typeof document === 'undefined') return
  if (isOpen) {
    lockScroll()
    document.addEventListener('keydown', handleKeydown)
    await nextTick()
    menuEl.value?.focus()
  } else {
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
          <a class="g-header__logo" href="/" aria-label="Go to home page">
            <GLogo />
          </a>
        </slot>
      </div>

      <ul v-if="links.length" class="g-header__links">
        <li v-for="link in links" :key="link.href">
          <a
            class="g-header__link"
            :class="{ 'g-header__link--active': link.active }"
            :href="link.href"
            :title="link.title ?? link.label"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            :aria-current="link.active ? 'page' : undefined"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <div class="g-header__right">
        <div v-if="$slots.actions" class="g-header__actions g-header__actions--desktop">
          <slot name="actions" />
        </div>
        <button
          v-if="links.length || $slots.actions"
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
      >
        <ul v-if="links.length" class="g-header__menu-links">
          <li v-for="link in links" :key="link.href">
            <a
              class="g-header__menu-link"
              :class="{ 'g-header__menu-link--active': link.active }"
              :href="link.href"
              :title="link.title ?? link.label"
              :target="link.external ? '_blank' : undefined"
              :rel="link.external ? 'noopener noreferrer' : undefined"
              :aria-current="link.active ? 'page' : undefined"
              @click="close()"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
        <div v-if="$slots.actions" class="g-header__actions g-header__actions--mobile">
          <slot name="actions" />
        </div>
      </nav>
    </Transition>
  </header>
</template>
