<script setup lang="ts">
const palette = [
  { name: 'corbeau', value: 'var(--g-color-corbeau)', hex: '#13131c' },
  { name: 'blue-graphite', value: 'var(--g-color-blue-graphite)', hex: '#3A383F' },
  { name: 'dark-ages', value: 'var(--g-color-dark-ages)', hex: '#9698A3' },
  { name: 'often-orange', value: 'var(--g-color-often-orange)', hex: '#FF714E' },
  { name: 'lush-aqua', value: 'var(--g-color-lush-aqua)', hex: '#004466' },
  { name: 'perfect-white', value: 'var(--g-color-perfect-white)', hex: '#F0EEEE' },
  { name: 'white', value: 'var(--g-color-white)', hex: '#FFFFFF' },
]
</script>

<template>
  <div class="demo-stack">
    <div class="demo-swatches">
      <div v-for="color in palette" :key="color.name" class="demo-swatch">
        <span class="demo-swatch__chip" :style="{ backgroundColor: color.value }" />
        <span class="demo-swatch__name">{{ color.name }}</span>
        <span class="demo-swatch__value">{{ color.hex }}</span>
      </div>
    </div>
    <div class="demo-stack demo-stack--tight">
      <p class="demo-type" style="font-family: var(--g-font-display); font-style: italic; font-weight: 900; font-size: 2rem">
        Montserrat 900 italic
      </p>
      <p class="demo-type" style="font-family: var(--g-font-sans); font-size: 1.25rem">
        IBM Plex Sans — human | engineer
      </p>
      <p class="demo-type" style="font-family: var(--g-font-mono); font-size: 0.875rem">
        IBM Plex Mono — const tokens = 'oklab'
      </p>
    </div>
  </div>
</template>
