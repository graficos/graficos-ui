<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { GLogo } from '@graficos/g-logo'
import { GThemeSwitcher } from '@graficos/g-theme-switcher'
import CodeBlock from './components/CodeBlock.vue'
import { pages, type ComponentGroup, type Page } from './registry'

const slugFromHash = () => window.location.hash.replace(/^#\/?/, '') || pages[0]!.slug

const activeSlug = ref(typeof window === 'undefined' ? pages[0]!.slug : slugFromHash())
const activePage = computed(() => pages.find((page) => page.slug === activeSlug.value) ?? pages[0]!)

const groupOrder: ComponentGroup[] = ['Overview', 'Foundations', 'Actions', 'Data display', 'Navigation', 'Layout', 'Templates']

const groups = computed(() =>
  groupOrder
    .map((name) => ({ name, pages: pages.filter((page) => page.group === name) }))
    .filter((group) => group.pages.length > 0)
)

function syncHash() {
  activeSlug.value = slugFromHash()
  window.scrollTo({ top: 0 })
}

onMounted(() => {
  window.addEventListener('hashchange', syncHash)
  if (!window.location.hash) window.history.replaceState(null, '', `#/${activeSlug.value}`)
})

onBeforeUnmount(() => window.removeEventListener('hashchange', syncHash))
</script>

<template>
  <div class="pg-shell">
    <header class="pg-header">
      <a class="pg-brand" href="#/home" aria-label="graficos design system playground home">
        <GLogo class="pg-brand__logo" />
        <span class="pg-brand__name">g-*</span>
      </a>
      <span class="pg-header__tag">graficos design system</span>
      <div class="pg-header__actions">
        <a
          class="pg-header__link"
          href="https://github.com/graficos/graficos-ui"
          target="_blank"
          rel="noopener noreferrer"
        >GitHub</a>
        <GThemeSwitcher />
      </div>
    </header>

    <div class="pg-body">
      <aside class="pg-sidebar">
        <nav v-for="group in groups" :key="group.name" class="pg-nav" :aria-label="group.name">
          <p class="pg-nav__title">{{ group.name }}</p>
          <ul class="pg-nav__list">
            <li v-for="page in group.pages" :key="page.slug">
              <a
                class="pg-nav__link"
                :class="{ 'pg-nav__link--active': page.slug === activePage.slug }"
                :href="`#/${page.slug}`"
                :aria-current="page.slug === activePage.slug ? 'page' : undefined"
              >{{ page.name }}</a>
            </li>
          </ul>
        </nav>
        <p class="pg-sidebar__note">Grouped like daisyUI (Actions, Data display, Navigation, Layout) plus Foundations and Templates. Every package is published independently under the <code>@graficos</code> scope.</p>
      </aside>

      <main class="pg-main" :class="{ 'pg-main--overview': activePage.kind === 'overview' }">
        <component :is="activePage.custom" v-if="activePage.kind === 'overview'" />
        <article v-else class="pg-page">
          <header class="pg-page__header">
            <p class="pg-eyebrow">{{ activePage.group }}</p>
            <h1 class="pg-title">{{ activePage.name }}</h1>
            <p class="pg-description">{{ activePage.description }}</p>
          </header>

          <section class="pg-section pg-section--install">
            <CodeBlock :code="activePage.install" label="Install" />
            <CodeBlock :code="activePage.importCode" label="Import" />
          </section>

          <section class="pg-section">
            <h2 class="pg-section__title">Demo</h2>
            <div class="pg-demo">
              <component :is="activePage.demo" />
            </div>
          </section>

          <section v-for="example in activePage.examples" :key="example.title" class="pg-section">
            <h2 class="pg-section__title">{{ example.title }}</h2>
            <CodeBlock :code="example.code" label="Vue" />
          </section>

          <section v-if="activePage.props?.length" class="pg-section">
            <h2 class="pg-section__title">Props</h2>
            <div class="pg-table-wrap">
              <table class="pg-props">
                <thead>
                  <tr>
                    <th>Prop</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="prop in activePage.props" :key="prop.name">
                    <td><code>{{ prop.name }}</code></td>
                    <td><code>{{ prop.type }}</code></td>
                    <td><code v-if="prop.default">{{ prop.default }}</code><span v-else>—</span></td>
                    <td>{{ prop.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section v-if="activePage.notes?.length" class="pg-section">
            <h2 class="pg-section__title">Notes</h2>
            <ul class="pg-notes">
              <li v-for="note in activePage.notes" :key="note">{{ note }}</li>
            </ul>
          </section>

          <footer class="pg-page__footer">
            <a
              class="pg-readme"
              :href="`https://github.com/graficos/graficos-ui/blob/main/packages/${activePage.slug}/README.md`"
              target="_blank"
              rel="noopener noreferrer"
            >Read the {{ activePage.slug }} README ↗</a>
          </footer>
        </article>
      </main>
    </div>
  </div>
</template>
