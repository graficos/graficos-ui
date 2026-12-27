<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'GButton' })

const props = withDefaults(
  defineProps<{
    href?: string
    type?: 'button' | 'submit' | 'reset'
    variant?: 'solid' | 'dashed'
    size?: 'sm' | 'md'
    disabled?: boolean
  }>(),
  {
    variant: 'solid',
    size: 'md',
    type: 'button',
  }
)

const isLink = computed(() => props.href !== undefined)
</script>

<template>
  <component
    :is="isLink ? 'a' : 'button'"
    class="g-button"
    :class="[`g-button--${variant}`, `g-button--${size}`]"
    :href="isLink ? href : undefined"
    :type="isLink ? undefined : type"
    :disabled="isLink ? undefined : disabled"
    :aria-disabled="isLink && disabled ? 'true' : undefined"
    :tabindex="isLink && disabled ? -1 : undefined"
  >
    <slot />
  </component>
</template>
