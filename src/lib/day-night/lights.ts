import { isNightAt } from '@/lib/day-night/timeline'
import type { Lights } from '@/types'

const LONG_AGO = -1e9

/** Day or night, for every screen at once on the stage and screen by screen on the still page. */
export function createLights(page: HTMLElement, cord: HTMLElement): Lights {
  const root = document.documentElement
  const screens = page.querySelectorAll<HTMLElement>('.beat, .tools')
  const stillLaptops = page.querySelectorAll<HTMLElement>('.still .nk')
  const liveLaptops = page.querySelectorAll<HTMLElement>('.cast .nk')
  const themeColour = document.querySelector<HTMLMetaElement>('meta[name=theme-color]')
  let isNight = false
  let lastCut = LONG_AGO

  const say = (next: boolean) => {
    isNight = next
    root.classList.toggle('night', isNight)
    if (themeColour) themeColour.content = isNight ? '#000000' : '#ffffff'
    cord.setAttribute('aria-checked', String(!isNight))
  }

  const shade = (el: HTMLElement, night: boolean) => {
    el.classList.toggle('night', night)
    el.classList.toggle('day', !night)
  }

  const paint = (next: boolean) => {
    say(next)
    screens.forEach((el) => shade(el, next))
    liveLaptops.forEach((nk) => nk.classList.toggle('on-light', !next))
  }

  return {
    isNight: () => isNight,
    sinceCut: () => performance.now() - lastCut,
    set: (next) => {
      if (next === isNight) return
      lastCut = performance.now()
      paint(next)
    },
    settle: (next) => {
      lastCut = LONG_AGO
      paint(next)
    },
    flipStill: () => {
      lastCut = performance.now()
      say(!isNight)
      screens.forEach((el) => shade(el, el.classList.contains('day')))
      stillLaptops.forEach((nk) => nk.classList.toggle('on-light'))
    },
    resetStill: () => {
      say(false)
      screens.forEach((el, i) => shade(el, isNightAt(i)))
      stillLaptops.forEach((nk) => {
        nk.classList.toggle('on-light', nk.closest('.beat')!.classList.contains('day'))
        nk.removeAttribute('style')
      })
    },
  }
}
