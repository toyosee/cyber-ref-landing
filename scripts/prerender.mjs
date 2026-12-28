// Writes one HTML file per page, so every address works on a static host and
// search engines and link previews see real content.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pageFor, pages, render } from '../.ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

function write(path, file) {
  const { title, description } = pageFor(path)
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:type" content="website" />`,
  ].join('\n    ')
  const html = template
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => render(path))
  const target = join('dist', file)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, html)
}

for (const { path } of pages) write(path, join(path, 'index.html'))
write('/not-found', '404.html')
rmSync('.ssr', { recursive: true })
console.log(`Wrote ${pages.length} pages and 404.html`)
