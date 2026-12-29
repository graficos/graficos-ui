<script setup lang="ts">
import { GCard } from '@graficos/g-card'
import { GExternalLink } from '@graficos/g-external-link'
import { GSectionTitle } from '@graficos/g-section-title'
import { GTag } from '@graficos/g-tag'

const credits = [
  {
    name: 'daisyUI',
    href: 'https://daisyui.com/components/',
    tag: 'Component groups',
    description:
      'The semantic component approach and the docs grouping we mirror: Actions, Data input, Data display, Navigation and Layout, plus our own Foundations and Templates groups.',
  },
  {
    name: 'uispace',
    href: 'https://uispace.dev/',
    tag: 'By Zernonia',
    description:
      'A browse-first showcase of small, standalone components you can copy in and own — the playground and one-package-per-component installs follow that idea.',
  },
  {
    name: 'UI SDK',
    href: 'https://ui-sdk.dev/docs',
    tag: 'Behaviors & primitives',
    description:
      'Separating behaviors and primitives from presentation. g-select ports UI SDK’s combobox and listbox keyboard, typeahead and popup behaviors into a presentational Vue component; that split is the model for future menus and popovers.',
  },
]
</script>

<template>
  <section id="credits" class="credits">
    <GSectionTitle
      title="Credits & inspiration"
      subtitle="g-* is built on top of the ideas and approaches of these projects — not their code. Thank you."
    />
    <p class="credits__lede">
      This design system exists because these projects showed how components, playgrounds and
      behaviors can be organised. We do not share shadcn components and we do not compile to
      multiple frameworks, by choice.
    </p>
    <div class="credits__grid">
      <GCard v-for="credit in credits" :key="credit.name" class="credits__card">
        <div class="credits__head">
          <h3 class="credits__name">
            <GExternalLink :href="credit.href" has-icon>{{ credit.name }}</GExternalLink>
          </h3>
          <GTag variant="solid">{{ credit.tag }}</GTag>
        </div>
        <p class="credits__text">{{ credit.description }}</p>
      </GCard>
    </div>
  </section>
</template>

<style scoped>
.credits {
  margin-top: 3rem;
}

.credits__lede {
  margin: 1.25rem 0 1.5rem;
  color: var(--g-text-muted);
  font-size: 0.95rem;
  line-height: 1.65;
}

.credits__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1rem;
}

.credits__card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 1.25rem;
}

.credits__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.credits__name {
  margin: 0;
  font-family: var(--g-font-display);
  font-size: 1.35rem;
  font-style: italic;
  font-weight: 900;
  line-height: 1.15;
}

.credits__text {
  margin: 0;
  color: var(--g-text-muted);
  font-size: 0.88rem;
  line-height: 1.6;
}
</style>
