import { CLOUD, DAY, MORNING, PULL_GAP } from '@/lib/day-night/timeline'
import type { Reading } from '@/types'

/** Keyboard reading: Tab turns to the screen a link is on, Space and Page keys turn one screen at a time. */
export function listenToReader(reading: Reading) {
  const { stage, beats, cord, signal, beat, shown, isPlain, goTo } = reading
  let lastFocus: EventTarget | null = null

  const followFocus = (e: FocusEvent) => {
    // Coming back to the browser tab focuses the same link again, which must not move the page.
    const isAgain = e.target === lastFocus
    lastFocus = e.target
    if (isPlain() || isAgain || !(e.target instanceof HTMLElement)) return
    const at = beats.findIndex((el) => el.contains(e.target as Node))
    if (at < 0 || at === shown() || !e.target.matches(':focus-visible')) return
    goTo(at)
  }

  const turnPage = (e: KeyboardEvent) => {
    const isSpace = e.key === ' '
    const isPageKey = e.key === 'PageDown' || e.key === 'PageUp'
    if (isPlain() || e.metaKey || e.ctrlKey || e.altKey || !(isSpace || isPageKey)) return
    if (isSpace && e.target instanceof Element && e.target.closest('a, button')) return
    const isBack = e.key === 'PageUp' || (isSpace && e.shiftKey)
    const now = beat()
    if (reading.isPastStage(0.05) || (now === MORNING && !isBack) || (now === DAY && isBack)) return
    e.preventDefault()
    if (e.repeat && reading.sinceCut() < PULL_GAP) return
    const next = now === DAY && reading.isNight() ? CLOUD : now + 1
    goTo(isBack ? now - 1 : next)
  }

  stage.addEventListener('focusin', followFocus, { signal })
  stage.addEventListener(
    'focusout',
    () => {
      if (document.hasFocus()) lastFocus = null
    },
    { signal },
  )
  cord.el.addEventListener(
    'focus',
    () => {
      if (!isPlain() && reading.isPastStage(0) && cord.el.matches(':focus-visible')) goTo(MORNING)
    },
    { signal },
  )
  addEventListener('keydown', turnPage, { signal })
}
