import { CREWS, EVERYONE } from '@/lib/day-night/scenes'
import { NARROW_QUERY } from '@/lib/day-night/timeline'
import type { Cast, Colour, Scene } from '@/types'

const HOP = 470
const FALL = 260
// Your laptop falls shut first. These lift off once it is out of the way, in ms.
const LIFT: Partial<Record<Colour, number>> = { yellow: 240, blue: 330, orange: 420 }

/** The six laptops of the live stage. scenes.css says where each stands, this says who is there and who hops. */
export function createCast(box: HTMLElement, signal: AbortSignal): Cast {
  const narrow = matchMedia(NARROW_QUERY)
  const crew = EVERYONE.map((colour) => {
    const el = box.querySelector<HTMLElement>(`.who.${colour}`)!
    return { colour, el, nk: el.querySelector<HTMLElement>('.nk')! }
  })
  type Member = (typeof crew)[number]
  const purple = crew[0]
  let now: Scene = 'day'
  let timers: ReturnType<typeof setTimeout>[] = []

  const replay = (el: HTMLElement, name: string, ms: number) => {
    el.classList.remove(name)
    void el.offsetWidth
    el.classList.add(name)
    setTimeout(() => el.classList.remove(name), ms)
  }

  const after = (ms: number, act: () => void) => timers.push(setTimeout(act, ms))
  const stop = () => {
    timers.forEach(clearTimeout)
    timers = []
  }

  const wake = ({ el, nk }: Member, name?: string, ms = 0) => {
    void el.offsetWidth
    el.classList.remove('is-away')
    void nk.offsetWidth
    nk.removeAttribute('data-shut')
    if (name) replay(el, name, ms)
  }

  const leave = ({ el, nk }: Member) => {
    el.classList.add('is-away')
    nk.setAttribute('data-shut', '')
  }

  const shutPurple = () => {
    const { el, nk } = purple
    el.classList.add('is-falling')
    void nk.offsetWidth
    nk.setAttribute('data-shut', '')
    after(FALL, () => {
      el.classList.remove('is-falling')
      replay(el, 'is-thud', 280)
    })
  }

  // Laptops in both scenes hop to their new place. New ones open their lids where they stand, one by one after a cut.
  const show = (scene: Scene, isCut: boolean) => {
    stop()
    const was = now
    now = scene
    const isStill = isCut || box.classList.contains('is-measuring')
    const isBetween = [scene, was].includes('cloud') && [scene, was].includes('dark')
    const isLoggingOff = scene === 'cloud' && was === 'dark' && !isStill
    box.classList.toggle('is-cutting', isStill)
    box.classList.remove(`at-${was}`)
    box.classList.add(`at-${scene}`)

    let late = 0
    const enter = (one: Member) => {
      const { colour, el } = one
      leave(one)
      el.style.transitionDelay = ''
      if (colour === 'purple' && scene === 'cloud') return el.classList.remove('is-away')
      if (colour === 'purple' && scene === 'morning' && isCut) {
        el.classList.remove('is-away')
        return after(260, () => wake(one))
      }
      if (scene === 'dark' && isCut) {
        return after(330 + late++ * 150, () => wake(one, 'is-startled', 420))
      }
      if (isBetween && narrow.matches && !isStill) {
        return after(LIFT[colour] ?? 80, () => wake(one, 'is-rising', 460))
      }
      wake(one)
    }

    const stay = ({ colour, el, nk }: Member) => {
      const isShut = colour === 'purple' && scene === 'cloud'
      const wait = isLoggingOff ? (LIFT[colour] ?? 0) : 0
      nk.toggleAttribute('data-shut', isShut && !isLoggingOff)
      el.style.transitionDelay = `${wait}ms`
      if (wait) after(wait, () => replay(el, 'is-hopping', HOP))
      else if (!isStill && !isLoggingOff) replay(el, 'is-hopping', HOP)
    }

    for (const one of crew) {
      const { colour, el } = one
      // On a phone the small ones would fly through the words between these two screens.
      const isFar = narrow.matches && colour !== 'purple' && isBetween
      const wasHere = CREWS[was].includes(colour) && !el.classList.contains('is-away') && !isFar
      el.classList.remove('is-falling')
      if (!CREWS[scene].includes(colour)) leave(one)
      else if (wasHere) stay(one)
      else enter(one)
    }
    if (isLoggingOff) shutPurple()
    void box.offsetWidth
    box.classList.remove('is-cutting')
  }

  const reset = () => {
    stop()
    box.className = 'cast at-day'
    now = 'day'
    crew.forEach(({ colour, el, nk }) => {
      el.className = `who ${colour}${colour === 'purple' ? '' : ' is-away'}`
      el.removeAttribute('style')
      nk.removeAttribute('data-shut')
    })
  }

  signal.addEventListener('abort', reset)

  return {
    show,
    startle: () =>
      crew.forEach(({ colour, el }) => {
        const isHere = CREWS[now].includes(colour) && !el.classList.contains('is-away')
        if (isHere) replay(el, 'is-startled', 520)
      }),
    still: (change) => {
      box.classList.add('is-measuring')
      change()
      void box.offsetWidth
      box.classList.remove('is-measuring')
    },
    leadWidth: () => purple.el.offsetWidth,
  }
}
