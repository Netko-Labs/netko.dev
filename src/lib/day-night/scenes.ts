import type { Colour, Scene, ThingName } from '@/types'

export const SCENES: Scene[] = [
  'day',
  'dark',
  'cloud',
  'dashi',
  'toasti',
  'washi',
  'whole',
  'morning',
]

export const CREWS: Record<Scene, Colour[]> = {
  day: ['purple'],
  dark: ['purple', 'orange', 'blue', 'yellow'],
  cloud: ['purple', 'orange', 'blue', 'yellow'],
  dashi: ['yellow'],
  toasti: ['blue'],
  washi: ['orange', 'pink'],
  whole: ['orange', 'pink', 'green', 'yellow', 'blue'],
  morning: ['purple', 'yellow', 'orange', 'blue'],
}

export const THINGS: Partial<Record<Scene, ThingName[]>> = {
  dashi: ['ask'],
  toasti: ['skid', 'cursor'],
  washi: ['page'],
}

export const EVERYONE: Colour[] = ['purple', ...CREWS.whole]
export const EVERYTHING: ThingName[] = ['page', 'skid', 'cursor', 'ask']
