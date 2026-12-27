<script setup lang="ts">
import { computed, useAttrs } from 'vue'

defineOptions({
  name: 'GExternalLink',
  inheritAttrs: false,
})

const props = withDefaults(
  defineProps<{
    href: string
    hasIcon?: boolean
  }>(),
  {
    hasIcon: false,
  }
)

const attrs = useAttrs()

const isPdf = computed(() => /\.pdf([?#]|$)/i.test(props.href))
const title = computed(() => (typeof attrs.title === 'string' && attrs.title ? attrs.title : props.href))

const rel = computed(() => {
  const tokens = new Set(['me', 'noopener', 'noreferrer'])
  if (typeof attrs.rel === 'string') {
    for (const token of attrs.rel.split(/\s+/)) {
      if (token) tokens.add(token)
    }
  }
  return [...tokens].join(' ')
})

const linkAttrs = computed(() => {
  const rest = { ...attrs }
  delete rest.rel
  delete rest.title
  delete rest.class
  return rest
})
</script>

<template>
  <a
    class="g-external-link"
    :class="attrs.class"
    :href="href"
    :title="title"
    target="_blank"
    :rel="rel"
    v-bind="linkAttrs"
  >
    <slot />
    <svg
      v-if="hasIcon"
      class="g-external-link__icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M5.616 20q-.691 0-1.153-.462T4 18.384V5.616q0-.691.463-1.153T5.616 4h5.615v1H5.616q-.231 0-.424.192T5 5.616v12.769q0 .23.192.423t.423.192h12.77q.23 0 .423-.192t.192-.423v-5.616h1v5.616q0 .69-.462 1.152T18.384 20zm4.123-5.03l-.708-.709L18.292 5H14V4h6v6h-1V5.708z"
      />
    </svg>
    <sup v-if="isPdf" class="g-external-link__pdf">PDF</sup>
  </a>
</template>
