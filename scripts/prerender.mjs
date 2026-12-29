import { randomUUID } from 'node:crypto'
import { readFile, unlink, writeFile } from 'node:fs/promises'
import { build } from 'vite'

const generated = new URL(`./.render-${randomUUID()}.mjs`, import.meta.url)
const index = new URL('../dist/index.html', import.meta.url)
const container = '<div id="root"></div>'
const { output } = await build({
  configFile: false,
  esbuild: { jsx: 'automatic' },
  logLevel: 'warn',
  build: { ssr: 'scripts/render.jsx', write: false },
})
const entry = output.find((item) => item.type === 'chunk' && item.isEntry)
if (!entry) throw new Error('Vite did not emit a prerender entry.')

await writeFile(generated, entry.code)
try {
  const { renderPage } = await import(generated.href)
  const html = await readFile(index, 'utf8')
  if (!html.includes(container)) throw new Error('Prerender could not find the root element.')
  await writeFile(index, html.replace(container, () => `<div id="root">${renderPage()}</div>`))
  console.log('Prerendered dist/index.html')
} finally {
  await unlink(generated)
}
