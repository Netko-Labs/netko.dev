import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from '@/App'
import { metadata, pages } from '@/content/pages'
import type { Page } from '@/types'

const origin = 'https://netko.dev'
const shell = await readFile('dist/index.html', 'utf8')

async function render(path: string, page: Page) {
  const { title, description } = metadata(page)
  const url = origin + path
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {page.kind === 'missing' && <meta name="robots" content="noindex" />}
    </>,
  )
  const html = shell
    .replace('<title>Netko Labs</title>', () => head)
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${renderToString(<App page={page} />)}</div>`,
    )
  const folder = page.kind === 'missing' ? 'dist/' : `dist${path}`
  await mkdir(folder, { recursive: true })
  await writeFile(folder + (page.kind === 'missing' ? '404.html' : 'index.html'), html)
}

for (const [path, page] of pages) await render(path, page)
await render('/404', { kind: 'missing' })
const entries = Array.from(pages.keys(), (path) => `  <url><loc>${origin}${path}</loc></url>`)
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`,
)
