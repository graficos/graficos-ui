import type { Component } from 'vue'
import { GAvatar } from '@graficos/g-avatar'
import { GBreadcrumb, type BreadcrumbItem } from '@graficos/g-breadcrumb'
import { GButton } from '@graficos/g-button'
import { GCard } from '@graficos/g-card'
import { GDashedBox } from '@graficos/g-dashed-box'
import { GDocsLayout } from '@graficos/g-docs-layout'
import { GExternalLink } from '@graficos/g-external-link'
import { GFooter, type FooterGroup, type FooterLink } from '@graficos/g-footer'
import { GHeader, type HeaderLink } from '@graficos/g-header'
import { GHero } from '@graficos/g-hero'
import { GLogo } from '@graficos/g-logo'
import { GPageLayout } from '@graficos/g-page-layout'
import { GPatternEdges, type PatternEdge } from '@graficos/g-pattern-edges'
import { GSectionTitle } from '@graficos/g-section-title'
import { GSelect, type SelectItem, type SelectOption } from '@graficos/g-select'
import { GTag } from '@graficos/g-tag'
import { GThemeSwitcher, useColorMode, type ColorMode } from '@graficos/g-theme-switcher'
import { GTime } from '@graficos/g-time'

const components: Component[] = [
  GAvatar,
  GBreadcrumb,
  GButton,
  GCard,
  GDashedBox,
  GDocsLayout,
  GExternalLink,
  GFooter,
  GHeader,
  GHero,
  GLogo,
  GPageLayout,
  GPatternEdges,
  GSectionTitle,
  GSelect,
  GTag,
  GThemeSwitcher,
  GTime,
]

const edge: PatternEdge = 'top'
const items: BreadcrumbItem[] = [{ label: 'Home', href: '/' }, { label: 'Post' }]
const headerLinks: HeaderLink[] = [{ label: 'Blog', href: '/blog', active: true }]
const footerLinks: FooterLink[] = [{ label: 'Docs', href: '/docs' }]
const footerGroups: FooterGroup[] = [{ title: 'Navigation', links: footerLinks }]
const selectItems: SelectItem[] = ['Free', { value: 'pro', label: 'Pro', disabled: true }]
const selectOption: SelectOption = { value: 'pro', label: 'Pro' }
const mode: ColorMode = 'system'
const { preference, resolved, setPreference } = useColorMode()

setPreference(mode)

export {
  components,
  edge,
  footerGroups,
  footerLinks,
  headerLinks,
  items,
  preference,
  resolved,
  selectItems,
  selectOption,
}
