export type Colour = 'purple' | 'orange' | 'pink' | 'green' | 'yellow' | 'blue'
export type LayerId = 'cloud' | 'dashi' | 'toasti' | 'washi'
export type Scene = 'day' | 'dark' | LayerId | 'whole' | 'morning'
export type ThingName = 'page' | 'skid' | 'cursor' | 'ask'

export interface Page {
  kind: 'home' | 'missing'
}

export interface PageProps {
  page: Page
}

export interface Layer {
  id: LayerId
  name: string
  role: string
  text: string
  href: string
  linkLabel: string
  icon: string
  nightIcon?: string
}

export interface LayerProps {
  layer: Layer
}

export interface Tool {
  name: string
  kind: string
  text: string
  href: string
  linkLabel: string
  icon: string
}

export interface Post {
  slug: string
  title: string
  date: string
  product: string
  summary: string
  sections: { title: string; paragraphs: string[] }[]
  reference?: { url: string; label: string }
}

export interface LaptopProps {
  colour: Colour
  isOnLight?: boolean
  isShut?: boolean
}

export interface FigureProps extends LaptopProps {
  hasMug?: boolean
  isAway?: boolean
}

export interface ThingProps {
  name: ThingName
}

export interface StillProps {
  scene: Scene
}

export interface Point {
  x: number
  y: number
}

export interface Size {
  w: number
  h: number
}

/** Heights in px from the top of the stage to the top of the sun. */
export interface Hang {
  rest: number
  low: number
  high: number
  dusk: number
  dawn: number
  dark: number
  morning: number
  west: number
}

export interface SunLetter {
  x: number
  top: number
  size: number
  scale: number
}

export interface Room {
  view: Size
  isNarrow: boolean
  lead: number
  orb: number
  floor: number
  letter: SunLetter
}

/** Where the reader is: a screen number and how far through it, from 0 to 1. */
export interface Place {
  at: number
  part: number
}

export interface Hand {
  id: number
  x: number
  from: number
  y: number
  dx: number
  dy: number
  far: number
}

export interface CordHooks {
  isPlain: () => boolean
  isReady: () => boolean
  onPull: () => void
  onMove: () => void
}

export interface Cord {
  el: HTMLElement
  orb: HTMLElement
  isHeld: () => boolean
  askew: () => number
  sunOffset: () => Point
  setSway: (much: number) => void
  setReach: (px: number) => void
  hang: (to: number, isNow?: boolean) => void
  kick: (much?: number) => void
  glide: (from?: number) => void
  clear: () => void
}

export interface Cast {
  show: (scene: Scene, isCut: boolean) => void
  startle: () => void
  still: (change: () => void) => void
  leadWidth: () => number
}

export interface Lights {
  isNight: () => boolean
  sinceCut: () => number
  set: (isNight: boolean) => void
  /** Repaints everything without counting as a flip. */
  settle: (isNight: boolean) => void
  flipStill: () => void
  resetStill: () => void
}

export interface Moon {
  fill: (beat: number, isNow: boolean) => void
}

export interface Gaze {
  look: (at: Point | null) => void
  watch: () => void
}

export interface Reading {
  stage: HTMLElement
  beats: HTMLElement[]
  cord: Cord
  signal: AbortSignal
  beat: () => number
  shown: () => number
  isPlain: () => boolean
  isNight: () => boolean
  isPastStage: (slack: number) => boolean
  sinceCut: () => number
  goTo: (beat: number) => void
}
