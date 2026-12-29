<script setup lang="ts">
import { ref } from 'vue'
import { GSelect } from '@graficos/g-select'

const region = ref('europe')
const regions = [
  { value: 'global', label: 'Worldwide' },
  { value: 'europe', label: 'Europe' },
  { value: 'north-america', label: 'North America' },
  { value: 'asia-pacific', label: 'Asia Pacific' },
]

const status = ref<string | null>(null)
const statuses = [
  { value: 'backlog', label: 'Backlog' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
  { value: 'archived', label: 'Archived', disabled: true },
]

const countries = [
  { value: 'fr', label: 'France' },
  { value: 'dk', label: 'Denmark', disabled: true },
  { value: 'se', label: 'Sweden' },
  { value: 'no', label: 'Norway' },
]
const country = ref('fr')
</script>

<template>
  <div class="demo-stack">
    <div class="demo-row demo-row--end">
      <label class="demo-item">
        <span class="demo-label">Region</span>
        <GSelect v-model="region" :items="regions" />
      </label>
      <label class="demo-item">
        <span class="demo-label">Placeholder</span>
        <GSelect v-model="status" :items="statuses" placeholder="Select a status" />
      </label>
      <label class="demo-item">
        <span class="demo-label">Disabled option</span>
        <GSelect v-model="country" :items="countries" />
      </label>
      <label class="demo-item">
        <span class="demo-label">Disabled</span>
        <GSelect v-model="region" :items="regions" disabled />
      </label>
    </div>
    <p class="demo-mono">
      region: <strong>{{ region }}</strong> · status: <strong>{{ status ?? 'null' }}</strong> ·
      country: <strong>{{ country }}</strong>
    </p>
    <p class="demo-card__text">
      Open a select and use the arrow keys, Home, End, Enter, Escape or typeahead. Denmark and
      Archived are disabled and skipped. With the trigger focused and closed, typing “n” selects
      Norway without opening the list.
    </p>
  </div>
</template>
