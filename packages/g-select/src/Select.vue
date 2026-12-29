<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import type { CSSProperties } from 'vue'
import type { SelectItem, SelectOption } from './types'

defineOptions({ name: 'GSelect', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue?: string | null
    items?: SelectItem[]
    placeholder?: string
    disabled?: boolean
    name?: string
  }>(),
  {
    modelValue: undefined,
    items: () => [],
    placeholder: 'Select an option',
    disabled: false,
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
}>()

const uid = useId()
const listboxId = `${uid}-listbox`
const optionId = (index: number) => `${uid}-option-${index}`

const options = computed<SelectOption[]>(() =>
  props.items.map((item) => (typeof item === 'string' ? { value: item, label: item } : item))
)

const selectedIndex = computed(() =>
  props.modelValue == null
    ? -1
    : options.value.findIndex((option) => option.value === props.modelValue)
)
const selectedOption = computed(() =>
  selectedIndex.value >= 0 ? options.value[selectedIndex.value] : undefined
)
const displayLabel = computed(() => selectedOption.value?.label ?? props.placeholder)

const open = ref(false)
const highlighted = ref<string | null>(null)
const triggerEl = ref<HTMLButtonElement | null>(null)
const listboxEl = ref<HTMLUListElement | null>(null)
const position = ref({
  top: 0,
  left: 0,
  minWidth: 0,
  maxHeight: 288,
  fontSize: '',
})

const highlightedIndex = computed(() =>
  highlighted.value === null
    ? -1
    : options.value.findIndex((option) => option.value === highlighted.value)
)

const listboxStyle = computed<CSSProperties>(() => ({
  top: `${position.value.top}px`,
  left: `${position.value.left}px`,
  minWidth: `${position.value.minWidth}px`,
  maxHeight: `${position.value.maxHeight}px`,
  fontSize: position.value.fontSize || undefined,
}))

let typeahead = ''
let typeaheadTimer: ReturnType<typeof setTimeout> | undefined
let listenersAttached = false

function resetTypeahead() {
  typeahead = ''
  if (typeaheadTimer) {
    clearTimeout(typeaheadTimer)
    typeaheadTimer = undefined
  }
}

function firstEnabled(): number | null {
  const index = options.value.findIndex((option) => !option.disabled)
  return index >= 0 ? index : null
}

function lastEnabled(): number | null {
  for (let index = options.value.length - 1; index >= 0; index -= 1) {
    if (!options.value[index]!.disabled) return index
  }
  return null
}

function initialHighlight(): number | null {
  const index = selectedIndex.value
  if (index >= 0 && !options.value[index]!.disabled) return index
  return firstEnabled()
}

function setHighlight(index: number | null, reveal = true) {
  if (index === null) {
    highlighted.value = null
    return
  }
  const option = options.value[index]
  if (!option || option.disabled) return
  highlighted.value = option.value
  if (reveal) nextTick(revealHighlighted)
}

function moveHighlight(step: 1 | -1) {
  const count = options.value.length
  if (count === 0) return
  const from = highlightedIndex.value
  if (from < 0) {
    setHighlight(step === 1 ? firstEnabled() : lastEnabled())
    return
  }
  for (let offset = 1; offset <= count; offset += 1) {
    const index = ((from + step * offset) % count + count) % count
    if (!options.value[index]!.disabled) {
      setHighlight(index)
      return
    }
  }
}

function revealHighlighted() {
  if (!open.value) return
  const el = listboxEl.value?.querySelector<HTMLElement>('[data-highlighted]')
  if (!el) return
  if (typeof el.scrollIntoView === 'function') {
    el.scrollIntoView({ block: 'nearest' })
    return
  }
  const list = listboxEl.value
  if (!list) return
  const top = el.offsetTop
  const bottom = top + el.offsetHeight
  if (top < list.scrollTop) list.scrollTop = top
  else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight
}

function updatePosition() {
  const trigger = triggerEl.value
  if (!trigger || typeof window === 'undefined') return
  const rect = trigger.getBoundingClientRect()
  const list = listboxEl.value
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  const gap = 4
  const padding = 8
  const limit = 288

  const naturalHeight = list?.scrollHeight ?? 0
  const below = viewportHeight - rect.bottom - gap - padding
  const above = rect.top - gap - padding
  const placeAbove = below < Math.min(naturalHeight || 160, 160) && above > below
  const available = Math.max(0, placeAbove ? above : below)
  const maxHeight = Math.max(0, Math.min(limit, available))
  const height = Math.min(naturalHeight || maxHeight, maxHeight)
  const width = list?.offsetWidth ?? 0

  let left = rect.left
  if (width > 0) {
    const maxLeft = viewportWidth - padding - width
    if (left > maxLeft) left = Math.max(padding, maxLeft)
  }

  position.value = {
    top: Math.round(placeAbove ? Math.max(padding, rect.top - gap - height) : rect.bottom + gap),
    left: Math.round(Math.max(padding, left)),
    minWidth: Math.round(rect.width),
    maxHeight: Math.round(maxHeight),
    fontSize: window.getComputedStyle(trigger).fontSize,
  }
}

function focusTrigger() {
  triggerEl.value?.focus({ preventScroll: true })
}

function onGlobalPointer(event: Event) {
  const target = event.target
  if (target instanceof Node) {
    if (triggerEl.value?.contains(target) || listboxEl.value?.contains(target)) return
    // A wrapping <label> activates the trigger itself; let its click toggle the list.
    const label = target instanceof Element ? target.closest('label') : null
    if (label && triggerEl.value && label.contains(triggerEl.value)) return
  }
  closeList(false)
}

function attachListeners() {
  if (listenersAttached || typeof document === 'undefined') return
  listenersAttached = true
  document.addEventListener('pointerdown', onGlobalPointer, true)
  document.addEventListener('mousedown', onGlobalPointer, true)
  document.addEventListener('click', onGlobalPointer, true)
  window.addEventListener('resize', updatePosition)
  window.addEventListener('scroll', updatePosition, true)
}

function detachListeners() {
  if (!listenersAttached || typeof document === 'undefined') return
  listenersAttached = false
  document.removeEventListener('pointerdown', onGlobalPointer, true)
  document.removeEventListener('mousedown', onGlobalPointer, true)
  document.removeEventListener('click', onGlobalPointer, true)
  window.removeEventListener('resize', updatePosition)
  window.removeEventListener('scroll', updatePosition, true)
}

function openList(focus: 'selected' | 'first' | 'last' = 'selected') {
  if (props.disabled) return
  resetTypeahead()
  const index = focus === 'first' ? firstEnabled() : focus === 'last' ? lastEnabled() : initialHighlight()
  highlighted.value = index === null ? null : options.value[index]!.value
  if (open.value) {
    nextTick(revealHighlighted)
    return
  }
  open.value = true
  attachListeners()
  nextTick(() => {
    updatePosition()
    revealHighlighted()
  })
}

function closeList(returnFocus = false) {
  if (!open.value) return
  open.value = false
  highlighted.value = null
  resetTypeahead()
  detachListeners()
  if (returnFocus) focusTrigger()
}

function selectOption(index: number, focus = true) {
  const option = options.value[index]
  if (!option || option.disabled) return
  const changed = option.value !== props.modelValue
  if (open.value) closeList(focus)
  else if (focus) focusTrigger()
  if (!changed) return
  emit('update:modelValue', option.value)
  emit('change', option.value)
}

function findTypeahead(char: string, current: number | null): number | null {
  const lower = char.toLowerCase()
  if (typeaheadTimer) clearTimeout(typeaheadTimer)
  const repeated = typeahead.length > 0 && [...typeahead].every((letter) => letter === lower)
  typeahead = repeated ? lower : typeahead + lower
  typeaheadTimer = setTimeout(() => {
    typeahead = ''
    typeaheadTimer = undefined
  }, 600)

  const matches = (index: number) => {
    const option = options.value[index]
    return Boolean(option && !option.disabled && option.label.toLowerCase().startsWith(typeahead))
  }
  const fromStart = () => {
    for (let index = 0; index < options.value.length; index += 1) {
      if (matches(index)) return index
    }
    return null
  }
  const fromCurrent = () => {
    const count = options.value.length
    if (count === 0) return null
    if (current === null || current < 0) return fromStart()
    for (let offset = 1; offset <= count; offset += 1) {
      const index = (current + offset) % count
      if (matches(index)) return index
    }
    return null
  }

  if (typeahead.length > 1) {
    const match = fromStart()
    if (match !== null) return match
    typeahead = lower
  }
  return fromCurrent()
}

function onTriggerClick() {
  if (props.disabled) return
  if (open.value) closeList(true)
  else openList()
}

function isPrintable(event: KeyboardEvent) {
  return event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey
}

function onTriggerKeydown(event: KeyboardEvent) {
  if (props.disabled || event.isComposing) return
  if (!open.value) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      openList('selected')
      return
    }
    if (event.key === 'Home') {
      event.preventDefault()
      openList('first')
      return
    }
    if (event.key === 'End') {
      event.preventDefault()
      openList('last')
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openList('selected')
      return
    }
    if (isPrintable(event)) {
      const match = findTypeahead(event.key, selectedIndex.value)
      if (match !== null) {
        event.preventDefault()
        selectOption(match, false)
      }
    }
    return
  }

  if (event.altKey && event.key === 'ArrowUp') {
    event.preventDefault()
    if (highlightedIndex.value >= 0) selectOption(highlightedIndex.value)
    else closeList(true)
    return
  }
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    moveHighlight(1)
    return
  }
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    moveHighlight(-1)
    return
  }
  if (event.key === 'Home' || event.key === 'PageUp') {
    event.preventDefault()
    setHighlight(firstEnabled())
    return
  }
  if (event.key === 'End' || event.key === 'PageDown') {
    event.preventDefault()
    setHighlight(lastEnabled())
    return
  }
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    if (highlightedIndex.value >= 0) selectOption(highlightedIndex.value)
    return
  }
  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    closeList(true)
    return
  }
  if (event.key === 'Tab') {
    closeList(false)
    return
  }
  if (isPrintable(event)) {
    const match = findTypeahead(event.key, highlightedIndex.value)
    if (match !== null) {
      event.preventDefault()
      setHighlight(match)
    }
  }
}

function onOptionPointerMove(index: number, event: Event) {
  if ((event as PointerEvent).pointerType === 'touch') return
  if (options.value[index]?.disabled) return
  if (highlighted.value !== options.value[index]!.value) highlighted.value = options.value[index]!.value
}

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) closeList()
  }
)

watch(options, (next) => {
  if (highlighted.value !== null) {
    const current = next.find((option) => option.value === highlighted.value)
    if (!current || current.disabled) highlighted.value = null
  }
  if (!open.value || highlighted.value !== null) return
  const index = initialHighlight()
  if (index !== null) setHighlight(index, false)
})

onBeforeUnmount(() => {
  resetTypeahead()
  detachListeners()
})
</script>

<template>
  <button
    ref="triggerEl"
    type="button"
    class="g-select"
    role="combobox"
    aria-haspopup="listbox"
    :aria-expanded="open ? 'true' : 'false'"
    :aria-controls="open ? listboxId : undefined"
    :aria-activedescendant="open && highlightedIndex >= 0 ? optionId(highlightedIndex) : undefined"
    :disabled="disabled"
    :data-placeholder="selectedOption ? undefined : ''"
    :data-disabled="disabled ? '' : undefined"
    v-bind="$attrs"
    @click="onTriggerClick"
    @keydown="onTriggerKeydown"
  >
    <span class="g-select__value">{{ displayLabel }}</span>
    <svg
      class="g-select__chevron"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="m5.5 7.5 4.5 4.5 4.5-4.5" />
    </svg>
  </button>

  <input
    v-if="name"
    type="hidden"
    :name="name"
    :value="selectedOption?.value ?? ''"
    :disabled="disabled"
  />

  <Teleport to="body">
    <ul
      v-if="open"
      :id="listboxId"
      ref="listboxEl"
      class="g-select__listbox"
      role="listbox"
      :style="listboxStyle"
      @mousedown.prevent
    >
      <li
        v-for="(option, index) in options"
        :id="optionId(index)"
        :key="option.value"
        class="g-select__option"
        :class="{ 'is-highlighted': option.value === highlighted, 'is-selected': option.value === modelValue, 'is-disabled': option.disabled }"
        role="option"
        :aria-selected="option.value === modelValue ? 'true' : 'false'"
        :aria-disabled="option.disabled ? 'true' : undefined"
        :data-highlighted="option.value === highlighted ? '' : undefined"
        :data-selected="option.value === modelValue ? '' : undefined"
        :data-disabled="option.disabled ? '' : undefined"
        @click="selectOption(index)"
        @pointermove="onOptionPointerMove(index, $event)"
        @mousedown.prevent
      >
        <span class="g-select__option-label">{{ option.label }}</span>
        <svg
          v-if="option.value === modelValue"
          class="g-select__check"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m4.5 10.5 3.5 3.5 7.5-8" />
        </svg>
      </li>
    </ul>
  </Teleport>
</template>
