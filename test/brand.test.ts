import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = process.cwd()
const publicDir = join(root, 'playground', 'public')
const brandDir = join(publicDir, 'brand')

const tokens = readFileSync(join(root, 'packages', 'g-theme', 'tokens.css'), 'utf8')

const tokenHex = (name: string) => {
  const hex = tokens
    .match(new RegExp(`--g-color-${name}: oklab\\([^)]*\\); /\\* (#[0-9A-Fa-f]{6}) \\*/`))?.[1]
    ?.toUpperCase()
  expect(hex, `missing --g-color-${name} hex comment in tokens.css`).toBeDefined()
  return hex as string
}

const orange = tokenHex('often-orange')
const corbeau = tokenHex('corbeau')
const perfectWhite = tokenHex('perfect-white')
const themeHexes = [
  orange,
  corbeau,
  perfectWhite,
  tokenHex('blue-graphite'),
  tokenHex('dark-ages'),
  tokenHex('lush-aqua'),
  '#FFFFFF',
]

const brandSvgs = [
  'graficos-mark.svg',
  'graficos-mark-mono.svg',
  'graficos-mark-white.svg',
  'graficos-wordmark.svg',
  'graficos-wordmark-white.svg',
]

const pngSize = (file: string) => {
  const png = readFileSync(file)
  expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a')
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) }
}

describe('brand assets', () => {
  it('uses the g-theme palette as its source of truth', () => {
    expect(orange).toBe('#FF714E')
    expect(corbeau).toBe('#13131C')
  })

  it('ships every mark, wordmark and social asset', () => {
    for (const file of [...brandSvgs, 'avatar.png', 'og-image.png', 'graficos-brand-assets.zip']) {
      expect(existsSync(join(brandDir, file)), `missing brand/${file}`).toBe(true)
    }
    for (const file of ['favicon.svg', 'favicon-96x96.png', 'favicon.ico', 'apple-touch-icon.png']) {
      expect(existsSync(join(publicDir, file)), `missing ${file}`).toBe(true)
    }
  })

  it.each(brandSvgs)('%s fills with g-theme colours only', (file) => {
    const svg = readFileSync(join(brandDir, file), 'utf8')
    const fills = [...svg.matchAll(/fill="#([0-9A-Fa-f]{6})"/g)].map((m) => `#${m[1].toUpperCase()}`)
    expect(fills.length).toBeGreaterThan(0)
    for (const fill of fills) expect(themeHexes).toContain(fill)
    expect(svg).not.toMatch(/73C5C1|DE7C00/i) // the retired mark colours
  })

  it('keeps the original mark shape across every variant', () => {
    const mark = readFileSync(join(brandDir, 'graficos-mark.svg'), 'utf8')
    expect(mark).toContain(`fill="${orange}"`)
    const path = mark.match(/ d="([^"]+)"/)![1]
    for (const file of ['graficos-mark-mono.svg', 'graficos-mark-white.svg']) {
      expect(readFileSync(join(brandDir, file), 'utf8')).toContain(` d="${path}"`)
    }
    expect(readFileSync(join(publicDir, 'favicon.svg'), 'utf8')).toBe(mark)
  })

  it('renders the mark in the often-orange at the expected raster sizes', () => {
    expect(pngSize(join(publicDir, 'favicon-96x96.png'))).toEqual({ width: 96, height: 96 })
    expect(pngSize(join(publicDir, 'apple-touch-icon.png'))).toEqual({ width: 180, height: 180 })
    expect(pngSize(join(brandDir, 'avatar.png'))).toEqual({ width: 460, height: 460 })
    expect(pngSize(join(brandDir, 'og-image.png'))).toEqual({ width: 1200, height: 630 })
  })

  it('builds a multi-size favicon.ico with PNG entries', () => {
    const ico = readFileSync(join(publicDir, 'favicon.ico'))
    expect(ico.readUInt16LE(2)).toBe(1) // type: icon
    expect(ico.readUInt16LE(4)).toBe(3) // 16, 32, 48
    for (const [index, size] of [16, 32, 48].entries()) {
      const entry = ico.subarray(6 + 16 * index, 22 + 16 * index)
      expect(entry[0]).toBe(size)
      expect(entry[1]).toBe(size)
      const dataOffset = entry.readUInt32LE(12)
      expect(ico.subarray(dataOffset, dataOffset + 8).toString('hex')).toBe('89504e470d0a1a0a')
    }
  })

  it('keeps the PWA manifest colours in sync with g-theme', () => {
    const manifest = JSON.parse(readFileSync(join(publicDir, 'site.webmanifest'), 'utf8'))
    expect(manifest.theme_color).toBe(orange)
    expect(manifest.background_color).toBe(corbeau)
    expect(manifest.icons).toContainEqual({ src: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' })
  })

  it('declares the og meta tags with an absolute image URL', () => {
    const html = readFileSync(join(root, 'playground', 'index.html'), 'utf8')
    expect(html).toContain('property="og:image" content="https://ui.graficos.net/brand/og-image.png"')
    expect(html).toContain('property="og:image:width" content="1200"')
    expect(html).toContain('property="og:image:height" content="630"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain(`name="theme-color" content="${orange}"`)
  })

  it('bundles a downloadable zip with the manifest and every file', () => {
    const zip = join(brandDir, 'graficos-brand-assets.zip')
    const listing = execFileSync('unzip', ['-Z1', zip], { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean)
    expect(listing).toContain('manifest.json')
    expect(listing).toContain('site.webmanifest')

    const manifest = JSON.parse(execFileSync('unzip', ['-p', zip, 'manifest.json'], { encoding: 'utf8' }))
    expect(manifest.palette['often-orange']).toBe('#FF714E')
    expect(manifest.manifest.theme_color).toBe('#FF714E')
    expect(manifest.manifest.background_color).toBe('#13131C')
    for (const { file } of manifest.files) expect(listing).toContain(file)
  })
})