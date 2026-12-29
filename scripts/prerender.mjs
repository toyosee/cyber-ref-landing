// Writes one HTML file per page, so every address works on a static host and
// search engines and link previews see real content.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pageFor, pages, render } from '../.ssr/entry-server.js'

// Netlify sets URL to the main address of the site. Link previews, canonical
// links and the sitemap need full addresses, so a local build leaves them out.
const site = process.env.URL?.replace(/\/+$/, '')
const address = (path) => site + (path === '/' ? '/' : `${path}/`)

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
    `<meta property="og:site_name" content="CyberRef" />`,
    ...(file === '404.html' ? ['<meta name="robots" content="noindex" />'] : site ? [
      `<link rel="canonical" href="${address(path)}" />`,
      `<meta property="og:url" content="${address(path)}" />`,
      `<meta property="og:image" content="${site}/preview.png" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="CyberRef: your lab commands, ready to paste, with no internet" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    ] : []),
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
if (site) {
  const urls = pages.map(({ path }) => `  <url><loc>${address(path)}</loc></url>`).join('\n')
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
rmSync('.ssr', { recursive: true })
console.log(`Wrote ${pages.length} pages and 404.html${site ? ` and sitemap.xml for ${site}` : ', without a sitemap because URL is not set'}`)
