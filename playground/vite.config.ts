import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const packages = [
  'g-avatar',
  'g-breadcrumb',
  'g-button',
  'g-card',
  'g-dashed-box',
  'g-docs-layout',
  'g-external-link',
  'g-footer',
  'g-header',
  'g-hero',
  'g-logo',
  'g-page-layout',
  'g-pattern-edges',
  'g-section-title',
  'g-select',
  'g-tag',
  'g-theme-switcher',
  'g-time',
]

const src = (name: string, file: string) =>
  fileURLToPath(new URL(`../packages/${name}/src/${file}`, import.meta.url))

// Resolve workspace packages to source so the playground hot-reloads while editing.
export default defineConfig({
  base: './',
  plugins: [vue()],
  resolve: {
    alias: [
      { find: '@graficos/g-theme/style.css', replacement: fileURLToPath(new URL('../packages/g-theme/style.css', import.meta.url)) },
      { find: '@graficos/g-theme/tokens.css', replacement: fileURLToPath(new URL('../packages/g-theme/tokens.css', import.meta.url)) },
      ...packages.flatMap((name) => [
        { find: `@graficos/${name}/style.css`, replacement: src(name, 'style.css') },
        { find: `@graficos/${name}`, replacement: src(name, 'index.ts') },
      ]),
    ],
  },
})
