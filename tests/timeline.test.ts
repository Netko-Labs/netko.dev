import { describe, expect, test } from 'bun:test'
import {
  beatAt,
  CLOUD,
  DAY,
  isNightAt,
  MORNING,
  NIGHT,
  partOf,
  STARTS,
  STOPS,
  topOf,
} from '@/lib/day-night/timeline'

const H = 900

describe('beatAt', () => {
  test('finds every screen from its start', () => {
    for (let beat = DAY; beat <= MORNING; beat++) expect(beatAt(STARTS[beat] * H, H, -1, false)).toBe(beat)
  })

  test('a small wobble at the cut does not switch back', () => {
    const cut = STARTS[NIGHT] * H
    expect(beatAt(cut - 4, H, NIGHT, false)).toBe(NIGHT)
    expect(beatAt(cut - 200, H, NIGHT, false)).toBe(DAY)
  })

  test('the cloud comes sooner once the sun was pulled by hand', () => {
    expect(beatAt(1.3 * H, H, DAY, false)).toBe(NIGHT)
    expect(beatAt(1.3 * H, H, DAY, true)).toBe(CLOUD)
  })
})

test('a swipe comes to rest once on every screen', () => {
  expect(STOPS.map((stop) => beatAt(stop * H, H, -1, false))).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
})

test('topOf and partOf undo each other', () => {
  for (const isEarly of [false, true]) {
    for (let beat = DAY; beat <= MORNING; beat++) {
      expect(partOf(topOf(beat, 0.3, isEarly), beat, isEarly)).toBeCloseTo(0.3)
    }
  }
})

test('it is day only on the first and last screen', () => {
  expect(STARTS.slice(0, -1).map((_, beat) => isNightAt(beat))).toEqual([
    false, true, true, true, true, true, true, false,
  ])
})
