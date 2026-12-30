export const DAY = 0
export const NIGHT = 1
export const CLOUD = 2
export const WHOLE = 6
export const MORNING = 7
export const TOOLS = 8

// Where each screen begins, in stage heights. The stage lets go at the last one.
export const STARTS = [0, 0.45, 1.05, 1.85, 2.45, 3.05, 3.65, 4.35, 4.8]
export const STAGE_END = STARTS[TOOLS]
const EARLY_CLOUD = 0.7
const SLACK = 0.04

// A window lower than this gets the still page.
export const LOWEST = 520
// In ms. Together they keep black and white flips under three a second, however the switch is worked.
export const CUT_GAP = 350
export const PULL_GAP = 450

export const NARROW_QUERY =
  '((max-width: 999px) and (max-aspect-ratio: 3/2)) or (max-aspect-ratio: 11/10)'
export const STILL_QUERY = '(prefers-reduced-motion: reduce)'

export const mix = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t))

export const isNightAt = (beat: number) => beat >= NIGHT && beat < MORNING

// Pulling the sun on the first screen already brings the night, so the next screen comes sooner.
export const startOf = (beat: number, isEarly: boolean) =>
  beat === CLOUD && isEarly ? EARLY_CLOUD : STARTS[beat]

const lengthOf = (beat: number, isEarly: boolean) =>
  startOf(beat + 1, isEarly) - startOf(beat, isEarly)

/** How far through a screen the reader is. `at` is the scroll position in stage heights. */
export const partOf = (at: number, beat: number, isEarly: boolean) =>
  (at - startOf(beat, isEarly)) / lengthOf(beat, isEarly)

export const topOf = (beat: number, part: number, isEarly: boolean) =>
  startOf(beat, isEarly) + part * lengthOf(beat, isEarly)

/** The screen at a scroll position. `current` holds on a little longer, so a wobble can't flicker. */
export function beatAt(y: number, height: number, current: number, isEarly: boolean) {
  let beat = MORNING
  while (beat > DAY && y < startOf(beat, isEarly) * height - 1) beat--
  const isJustBack = beat < current && y > (startOf(current, isEarly) - SLACK) * height
  return isJustBack ? current : beat
}
