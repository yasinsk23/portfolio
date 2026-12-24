// Builds a static GitHub Pages directory from dist/client: copies route
// entry points so deep links return 200, plus a 404.html SPA fallback.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const source = join(root, 'dist', 'client')
const output = join(root, 'pages-dist')

if (!existsSync(join(source, 'index.html'))) {
  throw new Error('dist/client/index.html not found. Run vite build first.')
}

rmSync(output, { recursive: true, force: true })
mkdirSync(output, { recursive: true })
cpSync(source, output, { recursive: true })

const html = readFileSync(join(output, 'index.html'), 'utf8')
const routes = ['about']
const siteSource = readFileSync(join(root, 'src', 'data', 'site.ts'), 'utf8')
for (const match of siteSource.matchAll(/slug:\s*'([^']+)'/g)) {
  routes.push(`work/${match[1]}`)
}

for (const route of routes) {
  const dir = join(output, ...route.split('/'))
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
}

writeFileSync(join(output, '404.html'), html)
writeFileSync(join(output, '.nojekyll'), '')

console.log(`Prepared GitHub Pages output with ${routes.length + 1} HTML routes in pages-dist`)
