<script setup lang="ts">
import { GExternalLink } from '@graficos/g-external-link'
</script>

<template>
  <div class="demo-stack">
    <p>
      <GExternalLink href="https://github.com/graficos">GitHub</GExternalLink>
      <span class="demo-sep">·</span>
      <GExternalLink href="https://graficos.net" has-icon>graficos.net</GExternalLink>
      <span class="demo-sep">·</span>
      <GExternalLink href="https://example.com/report.pdf">Annual report</GExternalLink>
    </p>
    <p>
      <GExternalLink href="https://example.com" title="Custom title" rel="author" has-icon>
        Custom title and extra rel token
      </GExternalLink>
    </p>
  </div>
</template>
