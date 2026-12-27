import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { build } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const packagesDir = resolve(root, 'packages')
const vueTsc = resolve(root, 'node_modules/.bin/vue-tsc')

const built = new Set()
const building = new Set()
const names = readdirSync(packagesDir)
  .filter((name) => existsSync(join(packagesDir, name, 'src/index.ts')))
  .sort()

function dependenciesOf(dir) {
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
  return Object.keys(pkg.dependencies ?? {})
    .filter((dep) => dep.startsWith('@graficos/'))
    .map((dep) => dep.slice('@graficos/'.length))
    .filter((dep) => names.includes(dep))
}

function orderedNames(name) {
  if (built.has(name)) return []
  if (building.has(name)) throw new Error(`Circular package dependency on ${name}`)
  building.add(name)
  const dir = join(packagesDir, name)
  const result = dependenciesOf(dir).flatMap(orderedNames)
  building.delete(name)
  built.add(name)
  return [...result, name]
}

const order = names.flatMap(orderedNames)

for (const name of order) {
  await buildPackage(name)
}

async function buildPackage(name) {
  const dir = join(packagesDir, name)

  rmSync(join(dir, 'dist'), { recursive: true, force: true })

  await build({
    configFile: false,
    root: dir,
    logLevel: 'warn',
    plugins: [vue()],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      cssCodeSplit: false,
      lib: {
        entry: resolve(dir, 'src/index.ts'),
        formats: ['es'],
        fileName: () => 'index.js',
        cssFileName: 'style',
      },
      rollupOptions: {
        external: (id) => id === 'vue' || id.startsWith('@graficos/'),
      },
    },
  })

  execFileSync(vueTsc, ['-p', 'tsconfig.json'], { cwd: dir, stdio: 'inherit' })
  console.log(`built @graficos/${name}`)
}
