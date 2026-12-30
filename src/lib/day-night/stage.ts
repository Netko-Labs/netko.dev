import { createCast } from '@/lib/day-night/cast'
import { createCord } from '@/lib/day-night/cord'
import { createGaze } from '@/lib/day-night/gaze'
import { createLights } from '@/lib/day-night/lights'
import { createMoon } from '@/lib/day-night/moon'
import { listenToReader } from '@/lib/day-night/reading'
import { hangIn, measureLetter } from '@/lib/day-night/room'
import { SCENES } from '@/lib/day-night/scenes'
import {
  beatAt,
  CLOUD,
  CUT_GAP,
  DAY,
  isNightAt,
  LOWEST,
  mix,
  MORNING,
  NARROW_QUERY,
  NIGHT,
  partOf,
  PULL_GAP,
  STAGE_END,
  startOf,
  STILL_QUERY,
  TOOLS,
  topOf,
  WHOLE,
} from '@/lib/day-night/timeline'
import type { Hang, Place, Point, Size, SunLetter } from '@/types'

/** Runs the day and night page until `signal` aborts, then leaves the still version behind. */
export function startDayNight(page: HTMLElement, signal: AbortSignal) {
  const root = document.documentElement
  const find = (query: string) => page.querySelector<HTMLElement>(query)!
  const hook = find('.hook')
  const stage = find('.stage')
  const tools = find('.tools')
  const ruler = find('.ruler')
  const beats = [...page.querySelectorAll<HTMLElement>('.beat')]
  const narrow = matchMedia(NARROW_QUERY)
  const still = matchMedia(STILL_QUERY)

  let isPlain = true
  let view: Size = { w: 0, h: 0 }
  let hang: Hang
  let letter: SunLetter
  let beat = -1
  let shown = -1
  let isEarly = false
  let hasPulled = false
  let later: ReturnType<typeof setTimeout> | undefined
  let pointer: Point | null = null
  let place: Place = { at: DAY, part: 0 }

  const partAt = (y: number, n: number) => partOf(y / view.h, n, isEarly)

  const lights = createLights(page, find('.cord'))
  const { isNight, sinceCut } = lights
  const cast = createCast(find('.cast'), signal)
  const gaze = createGaze(page, signal)
  const moon = createMoon(page.querySelector<SVGPathElement>('.moon path')!, signal)
  const cord = createCord(
    find('.cord'),
    {
      isPlain: () => isPlain,
      isReady: () => sinceCut() > PULL_GAP,
      onPull: () => pulled(),
      onMove: () => moved(),
    },
    signal,
  )

  const sunAt = () => {
    const box = hook.getBoundingClientRect()
    const { x, y } = cord.sunOffset()
    return { x: box.left + x, y: box.top + y }
  }

  const watchSun = () => {
    if (!isPlain) gaze.look(pointer ?? sunAt())
  }

  // The first two screens are one poster with two sides, so the cord turns one into the other.
  const sideOf = (n: number) => (n <= NIGHT ? Number(isNight()) : n)

  const present = (isCut: boolean) => {
    const next = sideOf(beat)
    const isFirst = shown < 0
    if (next !== shown) {
      beats.forEach((el, i) => el.classList.toggle('is-on', i === next))
      beats[NIGHT].classList.toggle('is-telling', isCut && shown === DAY)
      shown = next
      cast.show(SCENES[next], isCut && !isFirst)
    }
    if (isCut && !isFirst) cast.startle()
    stage.classList.toggle('has-door', beat !== CLOUD && beat !== MORNING)
    moon.fill(beat, isFirst || isCut)
    const isLetter = beat === MORNING
    cord.orb.style.transform = isLetter ? `scale(${letter.scale.toFixed(3)})` : ''
    cord.setSway(isLetter ? 0.2 : narrow.matches ? 0.8 : 1)
    setTimeout(watchSun, 480)
  }

  const hangAt = (y: number) => {
    if (beat === DAY) return isNight() ? hang.high : mix(hang.rest, hang.low, partAt(y, DAY))
    if (beat === MORNING) return hang.morning
    if (beat < WHOLE) {
      const night = startOf(NIGHT, isEarly)
      const part = (y / view.h - night) / (startOf(WHOLE, isEarly) - night)
      return mix(hang.high, hang.dusk, part)
    }
    return isNight() ? mix(hang.dusk, hang.dawn, partAt(y, WHOLE) * 1.15) : hang.dusk
  }

  // The moon drifts left as it sets, to go down behind the yellow laptop.
  const slideAt = (y: number) => {
    if (beat === MORNING) return letter.x
    return beat === WHOLE && isNight() ? mix(0, hang.west, partAt(y, WHOLE) * 1.15) : 0
  }

  const drift = (y: number) => {
    const x = slideAt(y)
    hook.style.transform = x ? `translateX(${x.toFixed(1)}px)` : ''
    const words = beats[shown].firstElementChild as HTMLElement
    const part = beat === DAY ? 0 : partAt(y, beat)
    const lift = shown === DAY || shown === MORNING ? 0 : mix(1, -1, part) * view.h * 0.012
    words.style.transform = lift ? `translateY(${lift.toFixed(1)}px)` : ''
  }

  const placeAt = (y: number): Place => {
    if (y > tools.offsetTop - ruler.offsetHeight / 2) {
      return { at: TOOLS, part: (y - tools.offsetTop) / tools.offsetHeight }
    }
    if (!isPlain) return { at: beat, part: partAt(y, beat) }
    const at = Math.max(0, beats.filter((el) => el.offsetTop <= y + ruler.offsetHeight / 3).length - 1)
    return { at, part: (y - beats[at].offsetTop) / beats[at].offsetHeight }
  }

  const topFor = ({ at, part }: Place, wasPlain: boolean) => {
    if (at === TOOLS) return tools.offsetTop + part * tools.offsetHeight
    if (!isPlain) return topOf(at, wasPlain ? 0.3 : Math.max(0.05, part), isEarly) * view.h
    return beats[at].offsetTop + (wasPlain ? part * beats[at].offsetHeight : 0)
  }

  const turnTo = (next: number) => {
    const before = beat
    const isCut = isNightAt(next) !== isNight()
    const isEnd = (before === MORNING && next === WHOLE) || (before === WHOLE && next === MORNING)
    beat = next
    lights.set(isNightAt(next))
    if (next > CLOUD || (next === DAY && !isNight())) isEarly = false
    if (next === WHOLE || (isCut && isEnd)) root.classList.add('is-behind')
    present(isCut)
    if (isCut && isEnd) cord.glide(next === MORNING ? hang.dark : undefined)
    else if (isCut && before >= 0) cord.kick()
  }

  const update = () => {
    const y = scrollY
    if (!isPlain) {
      const next = beatAt(y, view.h, beat, isEarly)
      if (next !== beat) {
        const wait = CUT_GAP - sinceCut()
        clearTimeout(later)
        if (isNightAt(next) !== isNight() && wait > 0) {
          later = setTimeout(update, wait)
          return
        }
        turnTo(next)
      }
      drift(y)
      cord.hang(hangAt(y))
    }
    place = placeAt(y)
  }

  const pulled = () => {
    hasPulled = true
    if (sinceCut() < PULL_GAP) return
    if (isPlain) return lights.flipStill()
    lights.set(!isNight())
    if (beat === DAY) isEarly = isNight()
    present(true)
    drift(scrollY)
    cord.hang(hangAt(scrollY))
  }

  const moved = () => {
    const off = cord.askew()
    if (beat !== WHOLE && (cord.isHeld() || off < 14)) root.classList.remove('is-behind')
    root.classList.toggle('is-o', beat === MORNING && off < letter.size * 0.3)
    if (cord.isHeld() || !pointer) gaze.look(sunAt())
  }

  const resetPlain = () => {
    cord.clear()
    clearTimeout(later)
    beat = shown = -1
    isEarly = false
    root.classList.remove('is-behind', 'is-o')
    lights.resetStill()
    hook.style.transform = cord.orb.style.transform = ''
    moon.fill(DAY, true)
    page.querySelectorAll('.say').forEach((el) => el.removeAttribute('style'))
  }

  const setStage = () => {
    const kept = beat
    letter = measureLetter(page, stage, hook, cord.orb)
    hang = hangIn({
      view,
      isNarrow: narrow.matches,
      lead: cast.leadWidth(),
      orb: cord.orb.offsetWidth,
      floor: ruler.offsetTop,
      letter,
    })
    cord.setReach(Math.max(56, hang.low - hang.rest))
    shown = beat = -1
    cast.still(() => {
      beat = beatAt(scrollY, view.h, beat, isEarly)
      if (beat !== kept) lights.settle(isNightAt(beat))
      present(false)
    })
    root.classList.toggle('is-behind', beat === WHOLE)
    cord.hang(hangAt(scrollY), true)
  }

  const measure = (isForced = false) => {
    const next = { w: root.clientWidth, h: ruler.offsetHeight }
    const willBePlain = still.matches || root.clientHeight < LOWEST
    const isFirst = !view.w
    const isSame = next.w === view.w && next.h === view.h && willBePlain === isPlain
    if (isSame && !isForced) return
    const was = place
    const wasPlain = isPlain
    view = next
    isPlain = willBePlain
    root.classList.toggle('plain', isPlain)
    if (isPlain && (isFirst || !wasPlain)) resetPlain()
    if (!isFirst && !isSame && (was.at || was.part)) {
      scrollTo({ top: topFor(was, wasPlain), behavior: 'instant' })
    }
    if (!isPlain) setStage()
    update()
  }

  const goTo = (n: number) => {
    scrollTo({ top: topOf(n, 0.2, isEarly) * view.h, behavior: 'instant' })
    update()
  }

  measure()
  root.dataset.live = ''
  gaze.watch()
  addEventListener(
    'pointermove',
    (e) => {
      pointer = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : null
    },
    { passive: true, signal },
  )
  root.addEventListener(
    'pointerleave',
    () => {
      pointer = null
      watchSun()
    },
    { signal },
  )
  addEventListener('scroll', update, { passive: true, signal })
  addEventListener('resize', () => measure(), { signal })
  still.addEventListener('change', () => measure(), { signal })
  listenToReader({
    stage,
    beats,
    cord,
    signal,
    goTo,
    sinceCut,
    beat: () => beat,
    shown: () => shown,
    isPlain: () => isPlain,
    isNight,
    isPastStage: (slack) => scrollY > (STAGE_END + slack) * view.h,
  })
  document.fonts?.ready.then(() => !signal.aborted && measure(true))
  // A small swing after the page settles shows the sun can be pulled.
  const nudge = setTimeout(() => {
    if (!isPlain && !hasPulled && beat === DAY) cord.kick(0.42)
  }, 700)

  signal.addEventListener('abort', () => {
    clearTimeout(nudge)
    isPlain = true
    resetPlain()
    root.classList.add('plain')
    delete root.dataset.live
  })
}
