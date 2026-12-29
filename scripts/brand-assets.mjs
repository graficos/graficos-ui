#!/usr/bin/env node
/**
 * Regenerates the graficos brand assets in playground/public from the SVG masters
 * and the @graficos/g-theme tokens: mark/wordmark colour variants, favicons,
 * apple-touch icon, GitHub avatar, the 1200x630 og image (headless Chrome),
 * the PWA manifest colours and the graficos-brand-assets.zip download bundle.
 *
 * Masters: playground/public/brand/graficos-mark.svg (the G) and the wordmark
 * paths in packages/g-logo/src/Logo.vue. Shapes stay unchanged; only colours move.
 *
 * Usage: node scripts/brand-assets.mjs [--skip-og]
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'playground', 'public')
const brandDir = join(publicDir, 'brand')

// -- 1. Palette: hex comments next to the oklab tokens are the source of truth.
const tokens = readFileSync(join(root, 'packages', 'g-theme', 'tokens.css'), 'utf8')
const color = (name) => {
  const hex = tokens.match(new RegExp(`--g-color-${name}: oklab\\([^)]*\\); /\\* (#[0-9A-Fa-f]{6}) \\*/`))?.[1]
  if (!hex) throw new Error(`missing --g-color-${name} hex comment in tokens.css`)
  return hex.toUpperCase()
}
const palette = {
  'often-orange': color('often-orange'),
  corbeau: color('corbeau'),
  'blue-graphite': color('blue-graphite'),
  'dark-ages': color('dark-ages'),
  'lush-aqua': color('lush-aqua'),
  'perfect-white': color('perfect-white'),
  white: '#FFFFFF',
}
const orange = palette['often-orange']

// -- 2. Masters: mark viewBox + path, wordmark viewBox + paths.
const markSvg = readFileSync(join(brandDir, 'graficos-mark.svg'), 'utf8')
const markViewBox = markSvg.match(/viewBox="([^"]+)"/)[1]
const markPath = markSvg.match(/ d="([^"]+)"/)[1]
const [, , mvbW, mvbH] = markViewBox.split(/\s+/).map(Number)

const logoVue = readFileSync(join(root, 'packages', 'g-logo', 'src', 'Logo.vue'), 'utf8')
const wordmarkViewBox = logoVue.match(/viewBox="([^"]+)"/)[1]
const wordmarkPaths = [...logoVue.matchAll(/<path\s+[^>]*d="([^"]+)"/g)].map((m) => m[1])
if (wordmarkPaths.length !== 2) throw new Error(`expected 2 wordmark paths in Logo.vue, found ${wordmarkPaths.length}`)

// -- 3. SVG variants (same shapes, g-theme fills).
const markVariant = (fill) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${markViewBox}"><path fill="${fill}" d="${markPath}"/></svg>`

const wordmarkVariant = (fill) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${wordmarkViewBox}"><g fill="${fill}" fill-rule="evenodd" clip-rule="evenodd">${wordmarkPaths
    .map((d) => `<path d="${d}"/>`)
    .join('')}</g></svg>`

// Raster helper: the mark centred on a fixed canvas, optional background.
const markPng = ({ width, height, markWidth, bg }) => {
  const scale = markWidth / mvbW
  const markHeight = mvbH * scale
  const x = ((width - markWidth) / 2).toFixed(3)
  const y = ((height - markHeight) / 2).toFixed(3)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${
    bg ? `<rect width="${width}" height="${height}" fill="${bg}"/>` : ''
  }<g transform="translate(${x} ${y}) scale(${scale.toFixed(5)})"><path fill="${orange}" d="${markPath}"/></g></svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

const writePng = async (opts, out) => {
  await sharp(await markPng(opts)).toFile(join(publicDir, out))
  console.log(`  playground/public/${out}`)
}

// Minimal ICO container with PNG-compressed entries (Vista+).
const buildIco = (entries) => {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(entries.length, 4)
  let offset = header.length + entries.length * 16
  const dir = entries.map(({ size, data }) => {
    const e = Buffer.alloc(16)
    e.writeUInt8(size === 256 ? 0 : size, 0)
    e.writeUInt8(size === 256 ? 0 : size, 1)
    e.writeUInt16LE(1, 4) // colour planes
    e.writeUInt16LE(32, 6) // bits per pixel
    e.writeUInt32LE(data.length, 8)
    e.writeUInt32LE(offset, 12)
    offset += data.length
    return e
  })
  return Buffer.concat([header, ...dir, ...entries.map((e) => e.data)])
}

// -- 4. The og image: HTML with the real site fonts inlined as data URIs (no
// display=swap race with headless screenshots), shot by headless Chrome.
const FONTS_CSS = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;600&family=Montserrat:ital,wght@1,900&display=swap'
const inlineFonts = async () => {
  const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36'
  const css = await (await fetch(FONTS_CSS, { headers: { 'User-Agent': ua } })).text()
  let inlined = css
  for (const url of new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]))) {
    const buf = Buffer.from(await (await fetch(url, { headers: { 'User-Agent': ua } })).arrayBuffer())
    inlined = inlined.replaceAll(url, `data:font/woff2;base64,${buf.toString('base64')}`)
  }
  return `<style>${inlined}</style>`
}

const renderOg = async (file) => {
  const html = `<!doctype html>
<html><head><meta charset="utf-8">
${await inlineFonts()}
<style>
  * { margin: 0; box-sizing: border-box }
  html, body { width: 1200px; height: 630px }
  body { background: ${palette.corbeau}; font-family: 'IBM Plex Sans', sans-serif }
  .frame { position: absolute; inset: 36px; border: 2px dashed ${orange} }
  .content { position: absolute; inset: 36px; padding: 64px 72px; display: flex; align-items: center; gap: 56px }
  .left { flex: 1 1 auto; min-width: 0 }
  .eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 19px; font-weight: 600; letter-spacing: 0.32em; text-transform: uppercase; color: ${orange}; margin-bottom: 28px }
  h1 { font-family: 'Montserrat', sans-serif; font-style: italic; font-weight: 900; font-size: 92px; line-height: 1.05; color: ${palette['perfect-white']} }
  .sub { font-size: 26px; line-height: 1.55; color: ${palette['dark-ages']}; margin-top: 28px; max-width: 640px }
  .mark { flex: 0 0 auto; width: 248px }
  .mark svg { display: block; width: 100%; height: auto }
</style></head>
<body>
  <div class="frame"></div>
  <div class="content">
    <div class="left">
      <p class="eyebrow">graficos.net</p>
      <h1>g-*</h1>
      <p class="sub">The graficos.net design system. Vue 3 + TS atoms, blocks, templates and design tokens.</p>
    </div>
    <div class="mark">${markVariant(orange)}</div>
  </div>
</body></html>`
  const tmp = join(tmpdir(), `g-og-${Date.now()}`)
  mkdirSync(tmp)
  const htmlFile = join(tmp, 'og.html')
  const shot = join(tmp, 'shot.png')
  writeFileSync(htmlFile, html)
  const chrome = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  if (!existsSync(chrome)) throw new Error(`headless Chrome not found at ${chrome} (set CHROME_PATH)`)
  execFileSync(
    chrome,
    [
      '--headless=new',
      `--screenshot=${shot}`,
      '--window-size=1200,630',
      '--force-device-scale-factor=1',
      '--hide-scrollbars',
      '--virtual-time-budget=20000',
      `file://${htmlFile}`,
    ],
    { stdio: 'pipe' }
  )
  copyFileSync(shot, file)
  rmSync(tmp, { recursive: true, force: true })
  console.log(`  playground/public/brand/og-image.png`)
}

// -- 5. PWA manifest: sync the g-theme colours (theme + background).
const manifestFile = join(publicDir, 'site.webmanifest')
const manifest = existsSync(manifestFile)
  ? JSON.parse(readFileSync(manifestFile, 'utf8'))
  : { name: 'graficos.net', short_name: 'gnet', icons: [], display: 'standalone' }
manifest.theme_color = orange
manifest.background_color = palette.corbeau
writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`)

// -- Run.
console.log('Regenerating graficos brand assets (g-theme palette):')
mkdirSync(brandDir, { recursive: true })

const files = {
  'graficos-mark.svg': markVariant(orange),
  'graficos-mark-mono.svg': markVariant(palette.corbeau),
  'graficos-mark-white.svg': markVariant(palette['perfect-white']),
  'graficos-wordmark.svg': wordmarkVariant(palette.corbeau),
  'graficos-wordmark-white.svg': wordmarkVariant(palette['perfect-white']),
}
for (const [file, svg] of Object.entries(files)) {
  writeFileSync(join(brandDir, file), `${svg}\n`)
  console.log(`  playground/public/brand/${file}`)
}

copyFileSync(join(brandDir, 'graficos-mark.svg'), join(publicDir, 'favicon.svg'))
console.log('  playground/public/favicon.svg')

await writePng({ width: 96, height: 96, markWidth: 96 }, 'favicon-96x96.png')
await writePng({ width: 180, height: 180, markWidth: 126, bg: palette.corbeau }, 'apple-touch-icon.png')
await writePng(
  {
    width: 460,
    height: 460,
    markWidth: 385, // same framing as the current GitHub avatar
  },
  'brand/avatar.png'
)

const icoEntries = []
for (const size of [16, 32, 48]) {
  icoEntries.push({ size, data: await markPng({ width: size, height: size, markWidth: size }) })
}
writeFileSync(join(publicDir, 'favicon.ico'), buildIco(icoEntries))
console.log('  playground/public/favicon.ico')

if (!process.argv.includes('--skip-og')) await renderOg(join(brandDir, 'og-image.png'))

// -- 6. Download bundle: manifest.json + every asset, zipped.
const bundleFiles = [
  ['graficos-mark.svg', 'The mark (letter G) in often-orange. SVG master for every other size.', brandDir],
  ['graficos-mark-mono.svg', 'The mark in corbeau, for light backgrounds and print.', brandDir],
  ['graficos-mark-white.svg', 'The mark in perfect-white, for dark backgrounds.', brandDir],
  ['graficos-wordmark.svg', 'The graficos.net wordmark in corbeau, for light backgrounds.', brandDir],
  ['graficos-wordmark-white.svg', 'The wordmark in perfect-white, for dark backgrounds.', brandDir],
  ['avatar.png', '460x460 profile avatar (transparent background). Upload as the GitHub avatar.', brandDir],
  ['og-image.png', '1200x630 Open Graph / social sharing image for ui.graficos.net.', brandDir],
  ['apple-touch-icon.png', '180x180 apple-touch-icon (corbeau background).', publicDir],
  ['favicon.svg', 'Browser favicon, SVG.', publicDir],
  ['favicon-96x96.png', 'Browser favicon, 96x96 PNG.', publicDir],
  ['favicon.ico', 'Browser favicon, 16/32/48 ICO.', publicDir],
  ['site.webmanifest', 'PWA manifest with the g-theme theme_color / background_color.', publicDir],
]
const assetManifest = {
  name: 'graficos brand assets',
  description:
    'graficos.net brand assets generated from the g-logo masters with the @graficos/g-theme palette. Shapes unchanged; colours from g-theme.',
  palette,
  manifest: { name: manifest.name, theme_color: manifest.theme_color, background_color: manifest.background_color },
  files: bundleFiles.map(([file, description]) => ({ file, description })),
}

const stage = join(tmpdir(), `g-brand-${Date.now()}`)
mkdirSync(stage)
writeFileSync(join(stage, 'manifest.json'), `${JSON.stringify(assetManifest, null, 2)}\n`)
for (const [file, , from] of bundleFiles) copyFileSync(join(from, file), join(stage, file))
execFileSync('zip', ['-r', '-q', join(brandDir, 'graficos-brand-assets.zip'), '.'], { cwd: stage })
rmSync(stage, { recursive: true, force: true })
console.log('  playground/public/brand/graficos-brand-assets.zip')

console.log(
  `\nDone. theme_color ${manifest.theme_color}, background_color ${manifest.background_color}.` +
    '\nUpload brand/avatar.png at https://github.com/settings/profile to update the GitHub avatar.'
)