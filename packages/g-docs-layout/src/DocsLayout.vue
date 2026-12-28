<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'

defineOptions({ name: 'GDocsLayout' })

const collapsed = ref(false)
const mobileOpen = ref(false)
const navId = `g-docs-layout-${useId()}`
const drawerEl = ref<HTMLElement | null>(null)
const menuBtnEl = ref<HTMLButtonElement | null>(null)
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

function handleKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (mobileOpen.value) {
    mobileOpen.value = false
    nextTick(() => menuBtnEl.value?.focus())
  } else if (collapsed.value) {
    collapsed.value = false
  }
}

function handleNavClick(event: MouseEvent) {
  if (!mobileOpen.value) return
  const target = event.target as HTMLElement | null
  if (target?.closest('a')) mobileOpen.value = false
}

watch(mobileOpen, async (isOpen) => {
  if (typeof document === 'undefined') return
  if (isOpen) {
    lockScroll()
    await nextTick()
    drawerEl.value?.focus()
  } else {
    unlockScroll()
  }
})

onMounted(() => window.addEventListener('keydown', handleKeydown))

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  unlockScroll()
})
</script>

<template>
  <div
    class="g-docs-layout"
    :class="{ 'g-docs-layout--collapsed': collapsed, 'g-docs-layout--mobile-open': mobileOpen }"
  >
    <header class="g-docs-layout__mobile-header">
      <div class="g-docs-layout__brand">
        <slot name="brand" />
      </div>
      <div class="g-docs-layout__mobile-actions">
        <slot name="mobile-actions" />
        <button
          ref="menuBtnEl"
          type="button"
          class="g-docs-layout__icon-btn g-docs-layout__menu-btn"
          :aria-label="mobileOpen ? 'Close navigation' : 'Open navigation'"
          :aria-expanded="mobileOpen"
          :aria-controls="navId"
          @click="mobileOpen = !mobileOpen"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M9 3v18" />
          </svg>
        </button>
      </div>
    </header>

    <div v-if="mobileOpen" class="g-docs-layout__backdrop" aria-hidden="true" @click="mobileOpen = false" />

    <aside
      :id="navId"
      ref="drawerEl"
      class="g-docs-layout__sidebar"
      tabindex="-1"
      aria-label="Documentation navigation"
    >
      <div class="g-docs-layout__sidebar-top">
        <div class="g-docs-layout__brand-row">
          <div class="g-docs-layout__brand">
            <slot name="brand" />
          </div>
          <button
            type="button"
            class="g-docs-layout__icon-btn g-docs-layout__collapse-btn"
            aria-label="Collapse sidebar"
            :aria-expanded="!collapsed"
            @click="collapsed = true"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M9 3v18" />
            </svg>
          </button>
          <button
            type="button"
            class="g-docs-layout__icon-btn g-docs-layout__close-btn"
            aria-label="Close navigation"
            @click="mobileOpen = false"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <slot name="sidebar-top" />
      </div>

      <div class="g-docs-layout__sidebar-body">
        <div class="g-docs-layout__nav" @click="handleNavClick">
          <slot name="sidebar" />
        </div>
        <div v-if="$slots['sidebar-footer']" class="g-docs-layout__sidebar-footer">
          <slot name="sidebar-footer" />
        </div>
      </div>
    </aside>

    <div v-if="collapsed" class="g-docs-layout__expand">
      <button
        type="button"
        class="g-docs-layout__icon-btn g-docs-layout__menu-btn"
        aria-label="Open sidebar"
        :aria-expanded="!collapsed"
        @click="collapsed = false"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
        </svg>
      </button>
      <slot name="mobile-actions" />
    </div>

    <main class="g-docs-layout__main">
      <div class="g-docs-layout__content" :class="{ 'g-docs-layout__content--with-aside': $slots.aside }">
        <div class="g-docs-layout__article">
          <slot />
        </div>
        <aside v-if="$slots.aside" class="g-docs-layout__aside" aria-label="On this page">
          <slot name="aside" />
        </aside>
      </div>
    </main>
  </div>
</template>
