import { github } from '@/content/links'
import type { Tool } from '@/types'

export const tools: Tool[] = [
  {
    name: 'Mirin',
    kind: 'App framework',
    text: 'Native desktop apps, written in React. It draws both Toasti and the DashiOs desktop. Open\u00a0source.',
    href: 'https://mirin.netko.dev',
    linkLabel: 'mirin.netko.dev',
    icon: '/images/mirin.svg',
  },
  {
    name: 'CodeWhiskers',
    kind: 'Code review and error tracking',
    text: 'Reviews every pull request and keeps the errors and logs together, on a server of your\u00a0own.',
    href: `${github}/code-whiskers`,
    linkLabel: 'CodeWhiskers on GitHub',
    icon: '/images/code-whiskers.svg',
  },
  {
    name: 'Anko',
    kind: 'Database client',
    text: 'A desktop app for PostgreSQL, MySQL and SQLite that your coding agents can use too. Built with\u00a0Mirin.',
    href: `${github}/Anko`,
    linkLabel: 'Anko on GitHub',
    icon: '/images/anko.webp',
  },
]
