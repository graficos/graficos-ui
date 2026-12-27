<script setup lang="ts">
import { GBreadcrumb } from '@graficos/g-breadcrumb'
</script>

<template>
  <div class="demo-stack">
    <GBreadcrumb
      :items="[
        { label: 'Home', href: '#/g-breadcrumb' },
        { label: 'Blog', href: '#/g-breadcrumb' },
        { label: 'Building graficos.net' },
      ]"
    />
    <GBreadcrumb
      :items="[
        { label: 'Home', href: '#/g-breadcrumb' },
        { label: 'Collections', href: '#/g-breadcrumb' },
        { label: 'Design systems', href: '#/g-breadcrumb' },
        { label: 'Slashes' },
      ]"
    />
  </div>
</template>
