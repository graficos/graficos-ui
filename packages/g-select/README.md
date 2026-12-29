# @graficos/g-select

Accessible select (combobox + listbox) with a popup list, keyboard navigation,
typeahead and form support.

## Install

```bash
pnpm add @graficos/g-select @graficos/g-theme
```

```ts
import '@graficos/g-theme/style.css'
import '@graficos/g-select/style.css'
import { GSelect } from '@graficos/g-select'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'

const region = ref('global')
const regions = [
  { value: 'global', label: 'Worldwide' },
  { value: 'europe', label: 'Europe' },
  { value: 'north-america', label: 'North America' },
]
</script>

<template>
  <label>
    Region
    <GSelect v-model="region" :items="regions" />
  </label>
</template>
```

`items` also accepts plain strings (`['Free', 'Pro']`), which are used as both
value and label.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `string \| null` | — | Selected value. Use `v-model`. |
| `items` | `(string \| { value: string; label: string; disabled?: boolean })[]` | `[]` | Options to show in the list. |
| `placeholder` | `string` | `'Select an option'` | Text shown while no option is selected. |
| `disabled` | `boolean` | `false` | Disables the trigger. |
| `name` | `string` | — | Renders a hidden input with the selected value for form submission. |

## Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | Fired when the selected value changes. |
| `change` | `string` | Fired with the new value after a user choice. |

## Notes

- Attributes such as `id`, `class`, `style`, `aria-label` and `aria-labelledby` go to the trigger button, so a wrapping `<label>` or an explicit aria label names the select.
- Closed trigger: `ArrowDown`/`ArrowUp`/`Home`/`End`/`Enter`/`Space` open the list, and typing selects the next matching option without opening it.
- Open list: arrows move the highlight, `Home`/`End`/`PageUp`/`PageDown` jump, typing moves the highlight, `Enter`/`Space` select, `Escape` closes without changing, `Alt+ArrowUp` selects and closes, and `Tab` closes.
- Disabled options are skipped by the keyboard and pointer and marked with `aria-disabled`.
- The listbox teleports to `<body>` with fixed positioning, flips above the trigger when there is no room below and closes on outside press or window resize/scroll tracking.
- The trigger uses `role="combobox"`, `aria-expanded`, `aria-controls` and `aria-activedescendant`; options use `role="option"` and `aria-selected`. Keep focus on the trigger while the list is open, as a native select does.

The source is in `packages/g-select` in the [graficos-ui repo](https://github.com/graficos/graficos-ui).
