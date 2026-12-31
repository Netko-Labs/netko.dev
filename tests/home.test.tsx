import { expect, test } from 'bun:test'
import { renderToString } from 'react-dom/server'
import App from '@/App'

const html = renderToString(<App page={{ kind: 'home' }} />)
const text = html.replace(/<[^>]+>/g, ' ')

test('products come in the agreed order', () => {
  const found = [...html.matchAll(/class="beat layer (\w+)/g)].map(([, id]) => id)
  expect(found).toEqual(['cloud', 'dashi', 'toasti', 'washi'])
})

test('there is no form, only links to the product sites', () => {
  expect(html).not.toMatch(/<form|<input/)
  expect(html).toContain('href="https://netko.cloud"')
  expect(html).toContain('href="https://toasti.dev"')
})

test('the copy keeps to the house rules', () => {
  expect(text).not.toMatch(/startup|waitlist|coming soon|planned|request an invite|—/i)
  expect(text).not.toMatch(/dashiOS|DashiOS|\bmirin\b(?!\.netko)|\bwashi\b(?!\.bot)/)
})
