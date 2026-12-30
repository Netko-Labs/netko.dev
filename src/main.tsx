import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import '@/index.css'
import App from '@/App'
import { metadata, pages } from '@/content/pages'
import type { Page } from '@/types'

const root = document.getElementById('root')!
const path = window.location.pathname.replace(/(?:\/index\.html|\/)?$/, '/')
const page: Page = pages.get(path) ?? { kind: 'missing' }
const app = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  document.title = metadata(page).title
  createRoot(root).render(app)
}

// Local reviews stay out of production analytics.
if (['netko.dev', 'www.netko.dev'].includes(window.location.hostname)) {
  const analytics = document.createElement('script')
  analytics.src = 'https://stats.netko.dev/script.js'
  analytics.dataset.websiteId = '7a952274-0a2b-4719-81f5-032c14d2b712'
  document.head.append(analytics)
}
