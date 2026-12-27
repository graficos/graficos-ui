import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const packagesDir = join(process.cwd(), 'packages')
const names = readdirSync(packagesDir).sort()

describe('workspace packages', () => {
  it('uses the @graficos scope and the g- prefix', () => {
    expect(names.length).toBeGreaterThan(1)
    for (const name of names) {
      expect(name.startsWith('g-')).toBe(true)
      const pkg = JSON.parse(readFileSync(join(packagesDir, name, 'package.json'), 'utf8'))
      expect(pkg.name).toBe(`@graficos/${name}`)
      expect(pkg.private).toBeUndefined()
      expect(pkg.publishConfig?.access).toBe('public')
      expect(pkg.license).toBe('MIT')
      expect(existsSync(join(packagesDir, name, 'README.md'))).toBe(true)
      expect(pkg.files).toContain('README.md')
    }
  })

  it.each(
    names.filter((name) => name !== 'g-theme').map((name) => [name])
  )('builds %s with js, types and tokenised css', (name) => {
    const dir = join(packagesDir, name)
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))

    expect(Object.keys(pkg.dependencies)).toContain('@graficos/g-theme')
    for (const [dep, range] of Object.entries(pkg.dependencies)) {
      expect(dep.startsWith('@graficos/g-')).toBe(true)
      expect(range).toBe('workspace:^')
      expect(existsSync(join(packagesDir, dep.slice('@graficos/'.length), 'package.json'))).toBe(true)
    }
    expect(pkg.peerDependencies).toEqual({ vue: '^3.5.0' })
    expect(pkg.exports['.'].types).toBe('./dist/index.d.ts')
    expect(pkg.exports['.'].import).toBe('./dist/index.js')
    expect(pkg.exports['./style.css']).toBe('./dist/style.css')

    const js = readFileSync(join(dir, 'dist/index.js'), 'utf8')
    expect(js).not.toContain('style.css')
    expect(existsSync(join(dir, 'dist/index.d.ts'))).toBe(true)
    expect(existsSync(join(dir, 'dist/style.css'))).toBe(true)

    const css = readFileSync(join(dir, 'dist/style.css'), 'utf8')
    expect(css).toContain('--g-color-often-orange')
    expect(css).toContain('--g-color-lush-aqua')
    expect(css).toContain('.dark')
  })
})

describe('@graficos/g-theme', () => {
  it('ships tokens, base and combined stylesheets', () => {
    const dir = join(packagesDir, 'g-theme')
    const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
    expect(pkg.exports['./style.css']).toBe('./style.css')
    expect(pkg.exports['./tokens.css']).toBe('./tokens.css')

    const tokens = readFileSync(join(dir, 'tokens.css'), 'utf8')
    for (const color of [
      'corbeau',
      'blue-graphite',
      'dark-ages',
      'often-orange',
      'lush-aqua',
      'perfect-white',
      'white',
    ]) {
      expect(tokens).toContain(`--g-color-${color}: oklab(`)
    }
    expect(tokens).toContain('.dark {')
    expect(readFileSync(join(dir, 'style.css'), 'utf8')).toContain("import './base.css'")
  })
})

describe('block packages bundle atom styles and externalise atom imports', () => {
  it.each([
    ['g-header', ['g-logo']],
    ['g-hero', ['g-dashed-box', 'g-pattern-edges']],
    ['g-section-title', ['g-dashed-box']],
  ])('%s bundles %s styles', (name, atoms) => {
    const dir = join(packagesDir, name)
    const css = readFileSync(join(dir, 'dist/style.css'), 'utf8')
    const js = readFileSync(join(dir, 'dist/index.js'), 'utf8')
    for (const atom of atoms) {
      expect(css).toContain(`.${atom}`)
      expect(js).toContain(`from "@graficos/${atom}"`)
    }
  })
})
