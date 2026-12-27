<script setup lang="ts">
import { GDocsLayout } from '@graficos/g-docs-layout'
import { GLogo } from '@graficos/g-logo'
</script>

<template>
  <div class="demo-template-frame demo-template-frame--docs">
    <GDocsLayout>
      <template #brand>
        <a class="demo-docs-brand" href="#/g-docs-layout">
          <GLogo style="height: 1rem" />
          <span>nuxt-comments</span>
        </a>
      </template>

      <template #sidebar-top>
        <button type="button" class="demo-docs-search">Search <span>⌘K</span></button>
      </template>

      <template #sidebar>
        <nav aria-label="Docs demo">
          <ul>
            <li><a href="#/g-docs-layout" aria-current="page">Introduction</a></li>
            <li><a href="#/g-docs-layout">Configuration</a></li>
            <li><a href="#/g-docs-layout">Authentication</a></li>
            <li><a href="#/g-docs-layout">Components</a></li>
          </ul>
        </nav>
      </template>

      <template #sidebar-footer>
        <div class="demo-docs-sidebar-footer">GitHub · Theme</div>
      </template>

      <template #mobile-actions>
        <button type="button" class="demo-docs-icon-btn" aria-label="Search">⌕</button>
      </template>

      <p class="demo-eyebrow" style="margin-bottom: 0.5rem">Introduction</p>
      <h2 class="demo-docs-title">Threaded comments for Nuxt 4</h2>
      <p class="demo-card__text">
        Article content goes in the default slot. The sidebar collapses on desktop, and below
        768px it becomes a drawer opened from the sticky mobile header.
      </p>
      <p class="demo-card__text">
        The optional aside slot renders a table of contents column from 1280px wide.
      </p>

      <template #aside>
        <nav class="demo-docs-toc" aria-label="On this page">
          <p class="demo-label">On this page</p>
          <a href="#/g-docs-layout">Introduction</a>
          <a href="#/g-docs-layout">Setup</a>
        </nav>
      </template>
    </GDocsLayout>
  </div>
</template>

<style scoped>
.demo-template-frame--docs :deep(.g-docs-layout) {
  grid-template-columns: 190px minmax(0, 1fr);
  min-height: 100%;
}

.demo-template-frame--docs :deep(.g-docs-layout__sidebar) {
  width: 190px;
  height: 28rem;
  max-height: 28rem;
}

.demo-template-frame--docs :deep(.g-docs-layout__content--with-aside) {
  grid-template-columns: minmax(0, 1fr) 140px;
}

.demo-template-frame--docs :deep(.g-docs-layout__article) {
  padding: 1.5rem 1.25rem 2rem;
}

.demo-template-frame--docs :deep(.g-docs-layout__aside) {
  padding: 1.5rem 0.75rem 1rem 0;
}

.demo-docs-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--g-link);
  font-family: var(--g-font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-decoration: none;
}

.demo-docs-search {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 2.25rem;
  padding: 0.375rem 0.5rem;
  border: 1px solid var(--g-border);
  border-radius: 8px;
  background-color: color-mix(in oklab, var(--g-bg-inset) 50%, transparent);
  color: var(--g-text-muted);
  font-family: var(--g-font-mono);
  font-size: 0.75rem;
  cursor: pointer;
}

.demo-docs-sidebar-footer {
  padding: 0.35rem 0.5rem;
  border: 1px solid var(--g-border);
  border-radius: 8px;
  background-color: color-mix(in oklab, var(--g-bg-inset) 50%, transparent);
  color: var(--g-text-muted);
  font-family: var(--g-font-mono);
  font-size: 0.7rem;
}

.demo-docs-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--g-text);
  font-size: 1.1rem;
  cursor: pointer;
}

.demo-docs-title {
  margin: 0 0 0.75rem;
  font-family: var(--g-font-display);
  font-style: italic;
  font-weight: 900;
  font-size: 1.6rem;
  line-height: 1.15;
}

.demo-docs-toc {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-family: var(--g-font-mono);
  font-size: 0.72rem;
}

.demo-docs-toc .demo-label {
  margin: 0 0 0.25rem;
}

.demo-docs-toc a {
  color: var(--g-text-muted);
  text-decoration: none;
}

.demo-docs-toc a:hover {
  color: var(--g-link);
}
</style>
