import type { Page } from '@/types'

export const pages = new Map<string, Page>([['/', { kind: 'home' }]])

export function metadata({ kind }: Page) {
  if (kind === 'missing') {
    return {
      title: 'Page not found · Netko Labs',
      description: 'Find your way back to Netko Labs.',
    }
  }
  return {
    title: 'Netko Labs',
    description:
      'We’re building the computer AI agents work on: the cloud, the operating system, the browser and the workspace.',
  }
}
