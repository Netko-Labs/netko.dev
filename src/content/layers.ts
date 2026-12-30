import { github, netkoCloud } from '@/content/links'
import type { Layer } from '@/types'

export const layers: Layer[] = [
  {
    id: 'cloud',
    name: 'Netko Cloud',
    role: 'Infrastructure',
    text: 'Full desktops in the cloud for AI agents, each in its own secure sandbox. Deploy your team’s agents, or build your own product on\u00a0top.',
    href: netkoCloud,
    linkLabel: 'netko.cloud',
    icon: '/images/netko-cloud-light.svg',
    nightIcon: '/images/netko-cloud-dark.svg',
  },
  {
    id: 'dashi',
    name: 'DashiOs',
    role: 'Operating system · Open source',
    text: 'The operating system on those desktops, made for agents and people. What you can do on it, your agent can do\u00a0too.',
    href: 'https://dashios.dev',
    linkLabel: 'dashios.dev',
    icon: '/images/dashi-ink.svg',
    nightIcon: '/images/dashi.svg',
  },
  {
    id: 'toasti',
    name: 'Toasti',
    role: 'Browser · Open source',
    text: 'The browser built for agents first. Bring any agent and let it browse, click and fill in forms. Take over whenever you\u00a0want.',
    href: `${github}/toasti`,
    linkLabel: 'Toasti on GitHub',
    icon: '/images/toasti.webp',
  },
  {
    id: 'washi',
    name: 'Washi',
    role: 'Workspace · Invitation only',
    text: 'Where it all comes together. We’re building a workspace where your team shares always-on agents, each with its own computer and the same docs, apps and\u00a0memory.',
    href: 'https://washi.bot',
    linkLabel: 'washi.bot',
    icon: '/images/washi.svg',
  },
]
