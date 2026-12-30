import { STILL_QUERY } from '@/lib/day-night/timeline'
import type { Gaze, Point } from '@/types'

const BLINK_EVERY = 900
const BLINK_LASTS = 260

const clamp = (n: number) => Math.max(-1, Math.min(1, n)).toFixed(3)

/** Points the eyes of every laptop on the page at a spot, and makes one blink now and then. */
export function createGaze(page: HTMLElement, signal: AbortSignal): Gaze {
  const still = matchMedia(STILL_QUERY)
  const laptops = [...page.querySelectorAll<HTMLElement>('.nk')]
  let target: Point | null = null
  let asked = 0

  const aim = () => {
    asked = 0
    const boxes = laptops.map((el) => el.getBoundingClientRect())
    laptops.forEach((el, i) => {
      const box = boxes[i]
      const dx = target ? (target.x - box.left - box.width / 2) / (innerWidth * 0.3) : 0
      const dy = target ? (target.y - box.top - box.height * 0.55) / (innerHeight * 0.3) : 0
      el.style.setProperty('--dx', clamp(dx))
      el.style.setProperty('--dy', clamp(dy))
    })
  }

  const look = (at: Point | null) => {
    if (still.matches || signal.aborted) return
    target = at
    asked ||= requestAnimationFrame(aim)
  }

  const blink = () => {
    if (document.hidden || still.matches) return
    const seen = laptops.filter((el) => {
      const box = el.getBoundingClientRect()
      return box.width && box.bottom > 0 && box.top < innerHeight
    })
    const one = seen[Math.floor(Math.random() * seen.length)]
    one?.classList.add('is-blinking')
    setTimeout(() => one?.classList.remove('is-blinking'), BLINK_LASTS)
  }

  const watch = () => {
    addEventListener('pointermove', (e) => look({ x: e.clientX, y: e.clientY }), {
      passive: true,
      signal,
    })
    document.documentElement.addEventListener('pointerleave', () => look(null), { signal })
    const blinking = setInterval(blink, BLINK_EVERY)
    signal.addEventListener('abort', () => {
      clearInterval(blinking)
      cancelAnimationFrame(asked)
    })
  }

  return { look, watch }
}
