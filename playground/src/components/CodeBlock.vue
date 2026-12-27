<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  code: string
  label?: string
}>()

const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch {
    // Clipboard can be blocked; the code stays selectable.
  }
}
</script>

<template>
  <div class="pg-code">
    <div class="pg-code__bar">
      <span class="pg-code__label">{{ label ?? 'Code' }}</span>
      <button type="button" class="pg-code__copy" @click="copy">
        {{ copied ? 'Copied' : 'Copy' }}
      </button>
    </div>
    <pre class="pg-code__pre"><code>{{ code }}</code></pre>
  </div>
</template>
