import type { Moon } from '@/types'

// How full the moon is on each screen: 0 is half, 1 is full. It fills as the layers add up.
const PHASES = [-0.5, -0.5, -0.25, 0.05, 0.35, 0.65, 1, 1]
const FILL_LASTS = 300

export function moonPath(phase: number) {
  const width = Math.max(0.5, Math.abs(phase) * 50).toFixed(2)
  return `M50 0A50 50 0 0 0 50 100A${width} 50 0 0 ${phase > 0 ? 0 : 1} 50 0Z`
}

export const FIRST_MOON = moonPath(PHASES[0])

export function createMoon(path: SVGPathElement, signal: AbortSignal): Moon {
  let now = PHASES[0]
  let frame = 0

  const draw = (phase: number) => {
    now = phase
    path.setAttribute('d', moonPath(phase))
  }

  const fill = (beat: number, isNow: boolean) => {
    cancelAnimationFrame(frame)
    const from = now
    const to = PHASES[beat] ?? PHASES[0]
    const began = performance.now()
    if (isNow || from === to) return draw(to)
    const step = (at: number) => {
      const t = Math.min(1, Math.max(0, at - began) / FILL_LASTS)
      draw(from + (to - from) * (1 - (1 - t) ** 3))
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
  }

  draw(now)
  signal.addEventListener('abort', () => cancelAnimationFrame(frame))
  return { fill }
}
