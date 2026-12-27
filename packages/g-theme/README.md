# @graficos/g-theme

Design tokens and base styles for the `@graficos/g-*` component packages.

## Install

```bash
pnpm add @graficos/g-theme
```

## Usage

```ts
import '@graficos/g-theme/style.css'
```

Component packages inline `tokens.css` in their own `style.css`, so you only need
this import for the base page styles (page background, text colour, selection).

| Entry | What it contains |
| --- | --- |
| `@graficos/g-theme/style.css` | Tokens + base page styles |
| `@graficos/g-theme/tokens.css` | CSS custom properties only |
| `@graficos/g-theme/base.css` | `html`, `body` and `::selection` rules |

## Dark mode

Add the `dark` class to `<html>`. `@graficos/g-theme-switcher` does this for you.

## Tokens

- **Palette**: `--g-color-corbeau`, `--g-color-blue-graphite`, `--g-color-dark-ages`,
  `--g-color-often-orange`, `--g-color-lush-aqua`, `--g-color-perfect-white`,
  `--g-color-white`.
- **Fonts**: `--g-font-sans` (IBM Plex Sans), `--g-font-mono` (IBM Plex Mono),
  `--g-font-display` (Montserrat).
- **Semantic**: `--g-bg`, `--g-bg-elevated`, `--g-bg-inset`, `--g-text`,
  `--g-text-muted`, `--g-border`, `--g-border-strong`, `--g-link`, `--g-accent`,
  `--g-on-accent`, `--g-focus-ring`, `--g-header-bg`, `--g-header-text`,
  `--g-header-border`.
- **Shape**: `--g-radius`, `--g-radius-full`.

Fonts are not bundled. Load IBM Plex Sans, IBM Plex Mono and Montserrat (900 italic
for display headings) however your app prefers, or fall back to system fonts.
