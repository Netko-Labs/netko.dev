import type { Hang, Room, SunLetter } from '@/types'

// Onest's lowercase o, in em: its width, and how far its foot sits above the bottom of the line box.
const LETTER_WIDTH = 0.6
const LETTER_FOOT = 0.287

// The sun is the second o of "Good", so it takes that letter's place and size.
export function measureLetter(
  page: HTMLElement,
  stage: HTMLElement,
  hook: HTMLElement,
  orb: HTMLElement,
): SunLetter {
  const letter = page.querySelector<HTMLElement>('.morning .o')!
  const box = letter.getBoundingClientRect()
  const em = parseFloat(getComputedStyle(letter).fontSize)
  const size = em * LETTER_WIDTH
  return {
    x: box.left + box.width / 2 - hook.offsetLeft,
    top: box.bottom - stage.getBoundingClientRect().top - em * LETTER_FOOT - size,
    size,
    scale: size / orb.offsetWidth,
  }
}

export function hangIn({ view, isNarrow, lead, orb, floor, letter }: Room): Hang {
  const rest = floor - lead * 0.884 - orb * 1.05
  return {
    rest,
    low: rest + lead * 0.15 + orb * 0.05,
    high: view.h * (isNarrow ? 0.085 : 0.075),
    dusk: view.h * (isNarrow ? 0.1 : 0.12),
    west: isNarrow ? 0 : view.w * -0.04,
    dawn: floor - orb * 1.1,
    dark: isNarrow ? view.h : floor - letter.size * 1.1,
    morning: letter.top,
  }
}
