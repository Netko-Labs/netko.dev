import { github } from '@/content/links'
import type { Post } from '@/types'

export const posts: Post[] = [
  {
    slug: 'inside-the-dashi-desktop',
    product: 'DashiOs',
    date: '2026-12-12',
    title: 'What happens when you click the DashiOs menu bar?',
    summary:
      'One click travels through Rust, TypeScript, and a native renderer. Following it explains how we built the DashiOs desktop.',
    sections: [
      {
        title: 'A click starts in Rust',
        paragraphs: [
          'Click the battery icon on a laptop running DashiOs. Before a menu can open, something has to work out which surface is under the pointer. On our desktop that job belongs to dashi-comp, the Wayland compositor.',
          'The compositor knows where windows sit, which display you’re using, and what the pointer is over. It can deliver the click to the menu bar without knowing what a battery menu looks like.',
        ],
      },
      {
        title: 'TypeScript decides what to show',
        paragraphs: [
          'The menu bar belongs to the desktop shell. It runs on Bun and describes its interface in React. The shell can look up the current power state, decide which controls belong in the menu, and update them when you plug in a charger.',
          'That division gives a contributor a useful starting point. To change the label beside the battery, start in the shell. To investigate a click that lands on the wrong window, start with the compositor.',
        ],
      },
      {
        title: 'The pixels have a short trip home',
        paragraphs: [
          'We use Mirin Metal to draw the React tree on a native surface. The compositor puts that surface together with the other windows on screen. The menu appears over your work.',
          'You can try a smaller version of the same idea with an applet. Have a separate process send a timer value to the menu bar once a minute. The shell takes care of drawing the text in the right color for the current theme.',
        ],
      },
    ],
    reference: {
      url: `${github}/dashiOS/blob/main/docs/architecture.md`,
      label: 'Read the DashiOs architecture guide',
    },
  },
  {
    slug: 'a-place-for-every-tab',
    product: 'Toasti',
    date: '2026-12-12',
    title: 'Keeping tab titles readable in Toasti',
    summary:
      'Open six pages from the same documentation site. Once the titles disappear, every tab looks like the right one.',
    sections: [
      {
        title: 'Try the six-tab test',
        paragraphs: [
          'Open the installation guide, a configuration reference, two examples, a migration guide, and the release notes for one library. Now narrow the window until the tabs show just their icons. Find the migration guide.',
          'The icon tells you which site you’re on. In this case you already know that. You need the part of the title that tells the six pages apart.',
        ],
      },
      {
        title: 'Let the list grow down',
        paragraphs: [
          'In Toasti, tabs sit in a vertical list. Each new page gets another row, so opening the release notes leaves just as much room for the title of the migration guide. The tradeoff is width. A sidebar can get in the way when the page itself needs that space.',
          'That’s why the sidebar can float over the page and tuck away again. Pin it while you’re jumping between examples. Hide it when you settle in to read.',
        ],
      },
      {
        title: 'Put the interruption somewhere else',
        paragraphs: [
          'Halfway through the upgrade, a teammate asks for a review. Open the diff, issue, and preview in a separate Space. When you come back to the upgrade, the original six pages are still together.',
          'A good test for a browser is how quickly you can find your place after someone interrupts you. That’s the moment we’re designing Toasti around.',
        ],
      },
    ],
  },
  {
    slug: 'a-useful-agent-handoff',
    product: 'Washi',
    date: '2026-12-12',
    title: 'Writing a handoff your next agent can use',
    summary:
      'A short project note can save a teammate or an AI agent from having to reconstruct a decision from a long chat.',
    sections: [
      {
        title: 'Lead with the decision',
        paragraphs: [
          'Imagine a team changing the way its app exports a table. By the end of a long conversation everyone agrees on the behavior. A week later, the person writing the tests has to read the whole thread to find it.',
          'Start a shared Washi page with a sentence a reader can act on. “Export the visible rows in the order shown, including any filters the user applied.” That one line gives the next person a way to tell whether the export works.',
        ],
      },
      {
        title: 'Keep the reason close',
        paragraphs: [
          'Add the reason underneath. “People filter the table to prepare a report. Exporting every row makes them repeat that work in a spreadsheet.” Link the original discussion for anyone who needs more detail.',
          'The reason matters when an agent changes the implementation. It explains why a faster shortcut that ignores the current filter would break the feature.',
        ],
      },
      {
        title: 'Leave a concrete next step',
        paragraphs: [
          'Finish with a small test. “Filter the table to two rows, reverse the sort order, and compare the exported file with the screen.” Ask the agent to record the result on the page and flag anything it couldn’t verify.',
          'Now the next reader can see the decision, the reason, and the evidence in one place. The chat can stay as long as it needs to be.',
        ],
      },
    ],
  },
]

export function postPath(post: Post) {
  return `/blog/${post.slug}/`
}
