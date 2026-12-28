import { getCurrentInstance, nextTick, onMounted, readonly, ref } from 'vue'

export type ColorMode = 'light' | 'dark' | 'system'
export type ResolvedColorMode = 'light' | 'dark'

const STORAGE_KEY = 'g-color-mode'
const MODES: ColorMode[] = ['dark', 'light', 'system']

const preference = ref<ColorMode>('system')
const resolved = ref<ResolvedColorMode>('light')
let initialized = false
let transitionId = 0

const isMode = (value: unknown): value is ColorMode => MODES.includes(value as ColorMode)

function systemMode(): ResolvedColorMode {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function resolve(mode: ColorMode): ResolvedColorMode {
  return mode === 'system' ? systemMode() : mode
}

function applyDom() {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('dark', resolved.value === 'dark')
}

function refresh() {
  resolved.value = resolve(preference.value)
  applyDom()
}

function init() {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isMode(stored)) preference.value = stored
  } catch {
    // Storage can be blocked; fall back to system preference.
  }

  refresh()

  if (typeof window.matchMedia === 'function') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (preference.value === 'system') refresh()
    })
  }
}

async function applyPreference(mode: ColorMode) {
  if (typeof document === 'undefined') {
    preference.value = mode
    return
  }

  const freeze = document.createElement('style')
  freeze.textContent = '*,*::before,*::after{transition:none!important}'
  document.head.append(freeze)

  preference.value = mode
  try {
    window.localStorage.setItem(STORAGE_KEY, mode)
  } catch {
    // Ignore blocked storage.
  }
  refresh()

  // Wait for Vue-rendered classes, then hold transitions until the snapshot is taken.
  await nextTick()
  await nextTick()
  void document.documentElement.offsetWidth
  freeze.remove()
}

function setPreference(mode: ColorMode) {
  if (preference.value === mode) return

  const canReveal =
    typeof document !== 'undefined' &&
    typeof document.startViewTransition === 'function' &&
    typeof window.matchMedia === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    resolve(mode) !== resolved.value

  if (!canReveal) {
    void applyPreference(mode)
    return
  }

  const token = String(++transitionId)
  document.documentElement.dataset.themeTransition = token
  const transition = document.startViewTransition(() => applyPreference(mode))
  transition.finished
    .catch(() => {})
    .finally(() => {
      if (document.documentElement.dataset.themeTransition === token) {
        delete document.documentElement.dataset.themeTransition
      }
    })
}

export function useColorMode(options: { init?: boolean } = {}) {
  if (options.init !== false && typeof window !== 'undefined') {
    if (getCurrentInstance()) onMounted(init)
    else init()
  }

  return {
    preference: readonly(preference),
    resolved: readonly(resolved),
    setPreference,
  }
}
