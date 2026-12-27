<script setup lang="ts">
import { GPatternEdges } from '@graficos/g-pattern-edges'
</script>

<template>
  <div class="demo-stack">
    <div class="demo-pattern-box">
      <GPatternEdges thickness="1.25em" class="demo-pattern-opacity" />
      <p class="demo-display demo-display--sm demo-pattern-caption">g-* graficos.net</p>
    </div>
    <div class="demo-pattern-strip">
      <GPatternEdges :sides="['top']" thickness="100%" />
    </div>
    <div class="demo-row">
      <div class="demo-pattern-box demo-pattern-box--small">
        <GPatternEdges :sides="['top', 'bottom']" thickness="6px" />
        <span class="demo-label">top + bottom</span>
      </div>
    </div>
  </div>
</template>
