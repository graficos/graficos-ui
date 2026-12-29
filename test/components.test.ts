import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { GAvatar } from '@graficos/g-avatar'
import { GBreadcrumb } from '@graficos/g-breadcrumb'
import { GButton } from '@graficos/g-button'
import { GCard } from '@graficos/g-card'
import { GDashedBox } from '@graficos/g-dashed-box'
import { GDocsLayout } from '@graficos/g-docs-layout'
import { GExternalLink } from '@graficos/g-external-link'
import { GFooter } from '@graficos/g-footer'
import { GHeader } from '@graficos/g-header'
import { GHero } from '@graficos/g-hero'
import { GLogo } from '@graficos/g-logo'
import { GPageLayout } from '@graficos/g-page-layout'
import { GPatternEdges } from '@graficos/g-pattern-edges'
import { GSectionTitle } from '@graficos/g-section-title'
import { GSelect } from '@graficos/g-select'
import { GTag } from '@graficos/g-tag'
import { GThemeSwitcher, useColorMode } from '@graficos/g-theme-switcher'
import { GTime } from '@graficos/g-time'

describe('GButton', () => {
  it('renders a solid md button by default', () => {
    const wrapper = mount(GButton, { slots: { default: 'Read the docs' } })
    const button = wrapper.get('button')
    expect(button.attributes('type')).toBe('button')
    expect(button.classes()).toEqual(['g-button', 'g-button--solid', 'g-button--md'])
    expect(button.text()).toBe('Read the docs')
  })

  it('supports variant, size, disabled and submit type', () => {
    const wrapper = mount(GButton, {
      props: { variant: 'dashed', size: 'sm', disabled: true, type: 'submit' },
    })
    const button = wrapper.get('button')
    expect(button.classes()).toContain('g-button--dashed')
    expect(button.classes()).toContain('g-button--sm')
    expect(button.attributes('type')).toBe('submit')
    expect(button.attributes('disabled')).toBeDefined()
  })

  it('renders an anchor when href is set', () => {
    const wrapper = mount(GButton, {
      props: { href: 'https://graficos.net', disabled: true },
      attrs: { target: '_blank' },
    })
    const link = wrapper.get('a')
    expect(link.attributes('href')).toBe('https://graficos.net')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('type')).toBeUndefined()
    expect(link.attributes('aria-disabled')).toBe('true')
    expect(link.attributes('tabindex')).toBe('-1')
  })
})

describe('GCard / GDashedBox', () => {
  it('renders a card with slot content and custom root element', () => {
    const wrapper = mount(GCard, { slots: { default: '<h2>Title</h2>' } })
    expect(wrapper.element.tagName).toBe('ARTICLE')
    expect(wrapper.get('.g-card h2').text()).toBe('Title')

    const section = mount(GCard, { props: { as: 'section' } })
    expect(section.element.tagName).toBe('SECTION')
  })

  it('renders a dashed box as a link or a component when asked', () => {
    const wrapper = mount(GDashedBox, {
      props: { as: 'a' },
      attrs: { href: '/docs' },
      slots: { default: 'Docs' },
    })
    const anchor = wrapper.get('a.g-dashed-box')
    expect(anchor.attributes('href')).toBe('/docs')

    const StubLink = defineComponent({
      props: { to: { type: String, default: '' } },
      setup: (props, { slots }) => () => h('a', { class: 'stub-link', href: props.to }, slots.default?.()),
    })
    const card = mount(GDashedBox, {
      props: { as: StubLink },
      attrs: { to: '/docs/api' },
      slots: { default: 'API' },
    })
    expect(card.get('a.stub-link.g-dashed-box').attributes('href')).toBe('/docs/api')
  })
})

describe('GPatternEdges', () => {
  it('renders all four edges by default', () => {
    const wrapper = mount(GPatternEdges)
    expect(wrapper.attributes('aria-hidden')).toBe('true')
    expect(wrapper.findAll('.g-pattern-edges__edge')).toHaveLength(4)
  })

  it('renders selected sides with the requested thickness', () => {
    const wrapper = mount(GPatternEdges, { props: { sides: ['top'], thickness: '1em' } })
    const edges = wrapper.findAll('.g-pattern-edges__edge')
    expect(edges).toHaveLength(1)
    expect(edges[0]!.classes()).toContain('g-pattern-edges__edge--top')
    expect(edges[0]!.attributes('style')).toContain('height: 1em')

    const vertical = mount(GPatternEdges, { props: { sides: ['left'], thickness: '4px' } })
    expect(vertical.get('.g-pattern-edges__edge').attributes('style')).toContain('width: 4px')
  })
})

describe('GLogo', () => {
  it('renders an accessible svg with the default label', () => {
    const wrapper = mount(GLogo)
    const svg = wrapper.get('svg')
    expect(svg.attributes('aria-label')).toBe('graficos.net')
    expect(svg.attributes('role')).toBe('img')
    expect(svg.get('title').text()).toBe('graficos.net')
  })

  it('accepts a custom label', () => {
    const wrapper = mount(GLogo, { props: { label: 'Home' } })
    expect(wrapper.get('svg').attributes('aria-label')).toBe('Home')
  })
})

describe('GTime', () => {
  it('formats dates in en-GB by default', () => {
    const wrapper = mount(GTime, { props: { date: '2026-12-27' } })
    const time = wrapper.get('time')
    expect(time.text()).toBe('27 December 2026')
    expect(time.attributes('datetime')).toBe('2026-12-27')
  })

  it('supports a locale and renders nothing for invalid or empty dates', () => {
    expect(mount(GTime, { props: { date: '2026-12-27', locale: 'es-ES' } }).text()).toContain('diciembre')
    expect(mount(GTime, { props: { date: '' } }).text()).toBe('')
    expect(mount(GTime, { props: { date: 'nope' } }).text()).toBe('')
  })
})

describe('GExternalLink', () => {
  it('opens in a new tab with safe rel tokens and title fallback', () => {
    const wrapper = mount(GExternalLink, {
      props: { href: 'https://example.com' },
      attrs: { rel: 'author', class: 'custom' },
      slots: { default: 'Example' },
    })
    const link = wrapper.get('a')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('me noopener noreferrer author')
    expect(link.attributes('title')).toBe('https://example.com')
    expect(link.classes()).toEqual(['g-external-link', 'custom'])
  })

  it('renders the icon and PDF marker', () => {
    const wrapper = mount(GExternalLink, {
      props: { href: 'https://example.com/report.pdf?download=1', hasIcon: true },
      attrs: { title: 'Report' },
      slots: { default: 'Report' },
    })
    expect(wrapper.get('a').attributes('title')).toBe('Report')
    expect(wrapper.find('svg.g-external-link__icon').exists()).toBe(true)
    expect(wrapper.get('sup.g-external-link__pdf').text()).toBe('PDF')
  })
})

describe('GBreadcrumb', () => {
  it('marks the last item as current and renders links for the rest', () => {
    const wrapper = mount(GBreadcrumb, {
      props: {
        ariaLabel: 'You are here',
        items: [
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: 'Post' },
        ],
      },
    })
    expect(wrapper.get('nav').attributes('aria-label')).toBe('You are here')
    expect(wrapper.findAll('a.g-breadcrumb__link')).toHaveLength(2)
    expect(wrapper.get('.g-breadcrumb__current').text()).toBe('Post')
    expect(wrapper.get('.g-breadcrumb__current').attributes('aria-current')).toBe('page')
    expect(wrapper.findAll('.g-breadcrumb__separator')).toHaveLength(2)
  })
})

describe('GTag', () => {
  it('renders an outline span by default and a solid anchor with href', () => {
    const span = mount(GTag, { slots: { default: 'Nuxt' } })
    expect(span.element.tagName).toBe('SPAN')
    expect(span.classes()).toContain('g-tag--outline')

    const link = mount(GTag, {
      props: { href: '/topics/nuxt', variant: 'solid' },
      slots: { default: 'Nuxt' },
    })
    expect(link.element.tagName).toBe('A')
    expect(link.attributes('href')).toBe('/topics/nuxt')
    expect(link.classes()).toContain('g-tag--solid')
  })
})

describe('GAvatar', () => {
  it('renders an image when src is provided', () => {
    const wrapper = mount(GAvatar, { props: { src: '/avatar.jpg', alt: 'Paul', name: 'Paul Melero' } })
    const img = wrapper.get('img.g-avatar')
    expect(img.attributes('src')).toBe('/avatar.jpg')
    expect(img.attributes('alt')).toBe('Paul')
  })

  it('falls back to the first initial or a question mark', () => {
    expect(mount(GAvatar, { props: { name: 'mara' } }).text()).toBe('M')
    expect(mount(GAvatar).text()).toBe('?')
    expect(mount(GAvatar).get('span').attributes('aria-hidden')).toBe('true')
  })
})

describe('GThemeSwitcher', () => {
  it('switches to dark mode, persists it and shares state', async () => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')

    const wrapper = mount(GThemeSwitcher)
    await flushPromises()

    const { preference } = useColorMode()
    expect(wrapper.findAll('button')).toHaveLength(3)

    await wrapper.get('button[title="Switch to dark mode"]').trigger('click')
    await flushPromises()

    expect(preference.value).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem('g-color-mode')).toBe('dark')
    expect(wrapper.get('button[aria-label="Mode dark"]').attributes('aria-pressed')).toBe('true')

    await wrapper.get('button[title="Switch to light mode"]').trigger('click')
    await flushPromises()

    expect(preference.value).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('g-color-mode')).toBe('light')

    wrapper.unmount()
  })

  it('can be controlled with a preference prop', async () => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')

    const wrapper = mount(GThemeSwitcher, { props: { preference: 'light' } })
    await flushPromises()

    expect(wrapper.get('button[aria-label="Mode light"]').attributes('aria-pressed')).toBe('true')
    await wrapper.get('button[title="Switch to dark mode"]').trigger('click')

    expect(wrapper.emitted('update:preference')).toEqual([['dark']])
    expect(wrapper.get('button[aria-label="Mode light"]').attributes('aria-pressed')).toBe('true')
    expect(window.localStorage.getItem('g-color-mode')).toBeNull()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    wrapper.unmount()
  })
})

describe('GHeader', () => {
  it('renders the default logo, links and actions slot', () => {
    const wrapper = mount(GHeader, {
      props: {
        links: [
          { label: 'Blog', href: '/blog', active: true },
          { label: 'GitHub', href: 'https://github.com/graficos', external: true },
        ],
      },
      slots: { actions: '<button class="action">Theme</button>' },
    })
    expect(wrapper.find('header.g-header').exists()).toBe(true)
    expect(wrapper.get('.g-header__logo').attributes('href')).toBe('/')
    expect(wrapper.find('.g-header__logo svg').exists()).toBe(true)

    const links = wrapper.findAll('.g-header__link')
    expect(links).toHaveLength(2)
    expect(links[0]!.attributes('aria-current')).toBe('page')
    expect(links[1]!.attributes('target')).toBe('_blank')
    expect(links[1]!.attributes('rel')).toBe('noopener noreferrer')
    expect(wrapper.find('.g-header__actions--desktop .action').exists()).toBe(true)
  })

  it('toggles the mobile menu, locks scroll and closes on link click or Escape', async () => {
    const wrapper = mount(GHeader, {
      props: { links: [{ label: 'Blog', href: '/blog' }] },
      slots: { actions: '<button class="action">Theme</button>' },
    })

    expect(wrapper.find('.g-header__menu').exists()).toBe(false)
    const burger = wrapper.get('.g-header__burger')
    await burger.trigger('click')
    expect(burger.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('.g-header__menu').exists()).toBe(true)
    expect(wrapper.find('.g-header__actions--mobile .action').exists()).toBe(true)
    expect(document.body.style.overflow).toBe('hidden')

    await wrapper.get('.g-header__menu-link').trigger('click')
    expect(wrapper.find('.g-header__menu').exists()).toBe(false)
    expect(document.body.style.overflow).toBe('')

    await burger.trigger('click')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()
    expect(wrapper.find('.g-header__menu').exists()).toBe(false)
    expect(document.body.style.overflow).toBe('')

    wrapper.unmount()
  })
})

describe('GFooter', () => {
  it('renders the compact footer with brand and external links', () => {
    const wrapper = mount(GFooter, {
      props: {
        name: 'Paul Melero',
        tagline: 'human | engineer',
        links: [
          { label: 'Docs', href: '/docs' },
          { label: 'GitHub', href: 'https://github.com/graficos', external: true },
        ],
      },
    })
    expect(wrapper.find('footer.g-footer--compact').exists()).toBe(true)
    expect(wrapper.get('.g-footer__name').text()).toBe('Paul Melero')
    expect(wrapper.get('.g-footer__tagline').text()).toBe('human | engineer')
    const links = wrapper.findAll('.g-footer__link')
    expect(links).toHaveLength(2)
    expect(links[0]!.attributes('href')).toBe('/docs')
    expect(links[1]!.attributes('target')).toBe('_blank')
    expect(links[1]!.attributes('rel')).toBe('noopener noreferrer')
  })

  it('renders the full footer with groups, media and actions slots', () => {
    const wrapper = mount(GFooter, {
      props: {
        variant: 'full',
        name: 'Paul',
        groups: [{ title: 'Navigation', links: [{ label: 'Home', href: '/' }] }],
      },
      slots: {
        media: '<span class="media-slot">M</span>',
        actions: '<button class="action-slot">A</button>',
      },
    })
    expect(wrapper.find('footer.g-footer--full').exists()).toBe(true)
    expect(wrapper.find('.g-footer__media .media-slot').exists()).toBe(true)
    expect(wrapper.find('.g-footer__actions .action-slot').exists()).toBe(true)
    expect(wrapper.get('.g-footer__group-title').text()).toBe('Navigation')
    expect(wrapper.get('.g-footer__group .g-footer__link').attributes('href')).toBe('/')
  })
})

describe('GHero', () => {
  it('renders content, pattern strip and actions/visual slots', () => {
    const wrapper = mount(GHero, {
      props: {
        eyebrow: '@graficos/nuxt-comments',
        title: 'Threaded comments for Nuxt 4',
        description: 'Embeddable, unstyled comments.',
      },
      slots: {
        actions: '<a class="cta" href="/docs">Docs</a>',
        visual: '<div class="visual">V</div>',
      },
    })
    expect(wrapper.get('.g-hero__eyebrow').text()).toBe('@graficos/nuxt-comments')
    expect(wrapper.get('.g-hero__title').text()).toBe('Threaded comments for Nuxt 4')
    expect(wrapper.get('.g-hero__description').text()).toBe('Embeddable, unstyled comments.')
    expect(wrapper.find('.g-hero__pattern').exists()).toBe(true)
    expect(wrapper.findAll('.g-pattern-edges__edge')).toHaveLength(1)
    expect(wrapper.find('.g-hero__inner--split').exists()).toBe(true)
    expect(wrapper.find('.g-hero__actions .cta').exists()).toBe(true)
    expect(wrapper.find('.g-hero__visual .visual').exists()).toBe(true)
  })

  it('can hide the pattern and replace the title slot', () => {
    const wrapper = mount(GHero, {
      props: { pattern: false },
      slots: { title: '<h2 class="custom-title">Custom</h2>' },
    })
    expect(wrapper.find('.g-hero__pattern').exists()).toBe(false)
    expect(wrapper.find('.g-hero__inner--split').exists()).toBe(false)
    expect(wrapper.get('.g-hero__panel .custom-title').text()).toBe('Custom')
  })
})

describe('GSectionTitle', () => {
  it('renders title and subtitle props with a per-instance pattern id', () => {
    const Parent = defineComponent({
      setup: () => () =>
        h('div', [
          h(GSectionTitle, { title: 'GRAFICOZZ', subtitle: 'Curated news.' }),
          h(GSectionTitle, { title: 'Other' }),
        ]),
    })
    const wrapper = mount(Parent)
    const sections = wrapper.findAll('.g-section-title')
    expect(sections).toHaveLength(2)
    expect(sections[0]!.get('.g-section-title__title').text()).toBe('GRAFICOZZ')
    expect(sections[0]!.get('.g-section-title__subtitle').text()).toBe('Curated news.')
    expect(sections[1]!.find('.g-section-title__subtitle').exists()).toBe(false)

    const firstId = sections[0]!.get('pattern').attributes('id')
    const secondId = sections[1]!.get('pattern').attributes('id')
    expect(firstId).toBeTruthy()
    expect(firstId).not.toBe(secondId)
    expect(sections[0]!.get('rect').attributes('fill')).toBe(`url(#${firstId})`)
  })

  it('supports default and subtitle slots', () => {
    const wrapper = mount(GSectionTitle, {
      slots: {
        default: '<p class="eyebrow">Topic</p><h1 class="heading">Design systems</h1>',
        subtitle: '<p class="sub">Everything tagged.</p>',
      },
    })
    expect(wrapper.get('.heading').text()).toBe('Design systems')
    expect(wrapper.get('.g-section-title__subtitle .sub').text()).toBe('Everything tagged.')
  })
})

describe('GPageLayout', () => {
  it('renders a contained main with header and footer slots', () => {
    const wrapper = mount(GPageLayout, {
      slots: {
        header: '<div class="header-slot">H</div>',
        default: '<p class="page-content">C</p>',
        footer: '<div class="footer-slot">F</div>',
      },
    })
    expect(wrapper.get('main').classes()).toContain('g-page-layout__main--contained')
    expect(wrapper.find('.g-page-layout__header .header-slot').exists()).toBe(true)
    expect(wrapper.find('main .page-content').exists()).toBe(true)
    expect(wrapper.find('.g-page-layout__footer .footer-slot').exists()).toBe(true)
  })

  it('supports full-width main and omits empty header/footer wrappers', () => {
    const wrapper = mount(GPageLayout, {
      props: { container: 'full' },
      slots: { default: 'Body' },
    })
    expect(wrapper.get('main').classes()).toContain('g-page-layout__main--full')
    expect(wrapper.find('.g-page-layout__header').exists()).toBe(false)
    expect(wrapper.find('.g-page-layout__footer').exists()).toBe(false)
  })
})

describe('GDocsLayout', () => {
  it('renders all slots and collapses/expands the sidebar', async () => {
    const wrapper = mount(GDocsLayout, {
      slots: {
        brand: '<span class="brand">Docs</span>',
        sidebar: '<a class="nav-link" href="/docs">Intro</a>',
        default: '<article class="content">Hello</article>',
        aside: '<span class="toc">TOC</span>',
      },
    })
    expect(wrapper.findAll('.brand')).toHaveLength(2)
    expect(wrapper.find('.nav-link').exists()).toBe(true)
    expect(wrapper.find('.content').exists()).toBe(true)
    expect(wrapper.find('.toc').exists()).toBe(true)

    await wrapper.get('.g-docs-layout__collapse-btn').trigger('click')
    expect(wrapper.get('.g-docs-layout').classes()).toContain('g-docs-layout--collapsed')
    expect(wrapper.find('.g-docs-layout__expand').exists()).toBe(true)

    await wrapper.get('.g-docs-layout__expand button').trigger('click')
    expect(wrapper.get('.g-docs-layout').classes()).not.toContain('g-docs-layout--collapsed')
    wrapper.unmount()
  })

  it('renders mobile-actions in the mobile header and the collapsed tray', async () => {
    const wrapper = mount(GDocsLayout, {
      slots: {
        brand: 'Docs',
        'mobile-actions': '<button class="mobile-search">Search</button>',
      },
    })
    expect(wrapper.findAll('.mobile-search')).toHaveLength(1)
    expect(wrapper.find('.g-docs-layout__mobile-header .mobile-search').exists()).toBe(true)

    await wrapper.get('.g-docs-layout__collapse-btn').trigger('click')
    expect(wrapper.findAll('.mobile-search')).toHaveLength(2)
    expect(wrapper.find('.g-docs-layout__expand .mobile-search').exists()).toBe(true)
    wrapper.unmount()
  })

  it('opens the mobile drawer, locks scroll and closes on Escape, backdrop or nav click', async () => {
    const wrapper = mount(GDocsLayout, {
      slots: { brand: 'Docs', sidebar: '<a class="nav-link" href="/docs">Intro</a>' },
    })
    const menuBtn = wrapper.get('.g-docs-layout__menu-btn')
    expect(menuBtn.attributes('aria-expanded')).toBe('false')

    await menuBtn.trigger('click')
    expect(menuBtn.attributes('aria-expanded')).toBe('true')
    expect(wrapper.get('.g-docs-layout').classes()).toContain('g-docs-layout--mobile-open')
    expect(document.body.style.overflow).toBe('hidden')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()
    expect(wrapper.get('.g-docs-layout').classes()).not.toContain('g-docs-layout--mobile-open')
    expect(document.body.style.overflow).toBe('')

    await menuBtn.trigger('click')
    await wrapper.get('.g-docs-layout__backdrop').trigger('click')
    expect(wrapper.get('.g-docs-layout').classes()).not.toContain('g-docs-layout--mobile-open')

    await menuBtn.trigger('click')
    await wrapper.get('.nav-link').trigger('click')
    expect(wrapper.get('.g-docs-layout').classes()).not.toContain('g-docs-layout--mobile-open')
    expect(document.body.style.overflow).toBe('')

    wrapper.unmount()
  })
})

describe('linkComponent adapter', () => {
  const StubLink = defineComponent({
    props: { href: { type: String, default: '' } },
    setup: (props, { slots }) => () => h('a', { class: 'stub-link', href: props.href }, slots.default?.()),
  })

  it('uses the adapter in button, tag and breadcrumb links', () => {
    const button = mount(GButton, {
      props: { href: '/contact', linkComponent: StubLink },
      slots: { default: 'Contact' },
    })
    expect(button.find('a.stub-link.g-button').attributes('href')).toBe('/contact')

    const tag = mount(GTag, {
      props: { href: '/topics/css', linkComponent: StubLink },
      slots: { default: 'CSS' },
    })
    expect(tag.find('a.stub-link.g-tag').attributes('href')).toBe('/topics/css')

    const breadcrumb = mount(GBreadcrumb, {
      props: { linkComponent: StubLink, items: [{ label: 'Home', href: '/' }, { label: 'Now' }] },
    })
    expect(breadcrumb.find('a.stub-link.g-breadcrumb__link').attributes('href')).toBe('/')
  })

  it('uses the adapter in header links and the logo, and supports mobileLinks', () => {
    const wrapper = mount(GHeader, {
      props: {
        linkComponent: StubLink,
        links: [{ label: 'Blog', href: '/blog' }],
        mobileLinks: [
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
        ],
      },
    })
    expect(wrapper.get('.g-header__logo.stub-link').attributes('href')).toBe('/')
    expect(wrapper.findAll('.g-header__link.stub-link')).toHaveLength(1)
    expect(wrapper.findAll('.g-header__menu-link')).toHaveLength(0)
  })

  it('uses the adapter in footer group links', () => {
    const wrapper = mount(GFooter, {
      props: {
        variant: 'full',
        linkComponent: StubLink,
        groups: [{ title: 'Navigation', links: [{ label: 'Home', href: '/' }] }],
      },
    })
    expect(wrapper.find('.g-footer__group a.stub-link.g-footer__link').attributes('href')).toBe('/')
  })
})

describe('GSectionTitle divider', () => {
  it('renders a divider only when a subtitle is present', () => {
    expect(mount(GSectionTitle, { props: { title: 'Title' } }).find('.g-section-title__divider').exists()).toBe(false)
    expect(
      mount(GSectionTitle, { props: { title: 'Title', subtitle: 'Sub' } }).find('.g-section-title__divider').exists()
    ).toBe(true)
  })
})

describe('GSelect', () => {
  const items = [
    { value: 'a', label: 'Alpha' },
    { value: 'b', label: 'Beta' },
    { value: 'c', label: 'Gamma' },
  ]
  const options = () => [...document.body.querySelectorAll<HTMLElement>('.g-select__option')]

  it('renders the selected label, placeholder and trigger attributes', () => {
    const wrapper = mount(GSelect, {
      props: { items, modelValue: 'b', name: 'letter' },
      attrs: { class: 'custom', 'aria-label': 'Pick a letter', id: 'pick' },
    })
    const trigger = wrapper.get('button')
    expect(trigger.classes()).toEqual(['g-select', 'custom'])
    expect(trigger.attributes('role')).toBe('combobox')
    expect(trigger.attributes('aria-label')).toBe('Pick a letter')
    expect(trigger.attributes('id')).toBe('pick')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(trigger.text()).toContain('Beta')
    expect(wrapper.get('input[type="hidden"]').attributes('name')).toBe('letter')
    expect(wrapper.get('input[type="hidden"]').attributes('value')).toBe('b')
    expect(document.body.querySelector('.g-select__listbox')).toBeNull()

    const empty = mount(GSelect, { props: { items: ['Free', 'Pro'], placeholder: 'Choose a plan' } })
    expect(empty.get('button').text()).toContain('Choose a plan')
    expect(empty.get('button').attributes('data-placeholder')).toBe('')
    wrapper.unmount()
    empty.unmount()
  })

  it('opens on click, highlights the selected option and selects with click', async () => {
    const wrapper = mount(GSelect, { props: { items, modelValue: 'a' }, attachTo: document.body })
    const trigger = wrapper.get('button')
    await trigger.trigger('click')
    await flushPromises()

    expect(trigger.attributes('aria-expanded')).toBe('true')
    const listbox = document.body.querySelector<HTMLElement>('.g-select__listbox')!
    expect(trigger.attributes('aria-controls')).toBe(listbox.id)
    expect(options().map((option) => option.textContent?.trim())).toEqual(['Alpha', 'Beta', 'Gamma'])
    expect(options()[0]!.getAttribute('aria-selected')).toBe('true')
    expect(options()[0]!.hasAttribute('data-highlighted')).toBe(true)
    expect(trigger.attributes('aria-activedescendant')).toBe(options()[0]!.id)

    options()[2]!.click()
    await flushPromises()
    expect(wrapper.emitted('update:modelValue')).toEqual([['c']])
    expect(wrapper.emitted('change')).toEqual([['c']])
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(document.body.querySelector('.g-select__listbox')).toBeNull()
    wrapper.unmount()
  })

  it('navigates with the keyboard, skips disabled options and closes with Escape', async () => {
    const wrapper = mount(GSelect, {
      props: {
        items: [
          { value: 'a', label: 'Alpha' },
          { value: 'b', label: 'Beta', disabled: true },
          { value: 'c', label: 'Gamma' },
        ],
        modelValue: 'a',
      },
      attachTo: document.body,
    })
    const trigger = wrapper.get('button')

    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()
    expect(options()[0]!.hasAttribute('data-highlighted')).toBe(true)

    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()
    expect(options()[1]!.getAttribute('aria-disabled')).toBe('true')
    expect(options()[2]!.hasAttribute('data-highlighted')).toBe(true)
    expect(trigger.attributes('aria-activedescendant')).toBe(options()[2]!.id)

    await trigger.trigger('keydown', { key: 'Escape' })
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(wrapper.emitted('change')).toBeUndefined()

    await trigger.trigger('keydown', { key: 'End' })
    await flushPromises()
    await trigger.trigger('keydown', { key: 'Enter' })
    await flushPromises()
    expect(wrapper.emitted('change')).toEqual([['c']])
    wrapper.unmount()
  })

  it('supports typeahead while open and closed', async () => {
    const closed = mount(GSelect, { props: { items, modelValue: 'a' } })
    await closed.get('button').trigger('keydown', { key: 'g' })
    await flushPromises()
    expect(closed.emitted('change')).toEqual([['c']])
    expect(closed.get('button').attributes('aria-expanded')).toBe('false')
    closed.unmount()

    const open = mount(GSelect, { props: { items, modelValue: 'a' }, attachTo: document.body })
    const trigger = open.get('button')
    await trigger.trigger('click')
    await flushPromises()
    await trigger.trigger('keydown', { key: 'b' })
    await flushPromises()
    expect(options()[1]!.hasAttribute('data-highlighted')).toBe(true)
    await trigger.trigger('keydown', { key: 'Enter' })
    await flushPromises()
    expect(open.emitted('change')).toEqual([['b']])
    open.unmount()
  })

  it('closes on an outside press and ignores a disabled select', async () => {
    const wrapper = mount(GSelect, { props: { items, modelValue: 'a' }, attachTo: document.body })
    const trigger = wrapper.get('button')
    await trigger.trigger('click')
    await flushPromises()
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    await flushPromises()
    expect(trigger.attributes('aria-expanded')).toBe('false')

    const disabled = mount(GSelect, {
      props: { items, modelValue: 'a', disabled: true, name: 'letter' },
    })
    expect(disabled.get('button').attributes('disabled')).toBeDefined()
    expect(disabled.get('input[type="hidden"]').attributes('disabled')).toBeDefined()
    expect(disabled.get('input[type="hidden"]').attributes('value')).toBe('a')
    await disabled.get('button').trigger('click')
    expect(disabled.get('button').attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
    disabled.unmount()
  })
})
