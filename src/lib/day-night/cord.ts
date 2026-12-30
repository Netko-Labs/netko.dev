import type { Cord, CordHooks, Hand } from '@/types'

// Springs as [stiffness, damping].
const REST = [330, 20]
const LIFT = [500, 30]
const TUG = [260, 4]
const GLIDE = [42, 11.7]

const LIFT_LASTS = 70
const TUG_LONGEST = 260
const GLIDE_LASTS = 1200
const DRAG_FROM = 8
const WIDEST = 0.5

/** The sun on its cord: a pendulum on a spring. Scroll sets how far it hangs, a hand can pull it further. */
export function createCord(el: HTMLElement, hooks: CordHooks, signal: AbortSignal): Cord {
  const orb = el.querySelector<HTMLElement>('.orb')!
  const root = document.documentElement
  let long = 200
  let speed = 0
  let angle = 0
  let turn = 0
  let rest = 200
  let sway = 1
  let reach = 90
  let hand: Hand | null = null
  let tug = 0
  let slowUntil = 0
  let frame = 0
  let last = 0
  let isSpent = false
  let isDrag = false

  const draw = () => {
    el.style.transform = `rotate(${angle}rad) translateY(${long}px)`
    hooks.onMove()
  }

  const follow = ({ dx, dy, y }: Hand) => {
    const extra = Math.hypot(dx, y + dy) - y
    const held = extra <= reach ? extra : reach + (extra - reach) * 0.22
    long = y + Math.max(-reach * 0.4, held)
    angle = Math.max(-WIDEST, Math.min(WIDEST, -Math.atan2(dx, Math.max(60, y + dy))))
    speed = 0
    turn = 0
    if (!isSpent && extra >= reach) {
      isSpent = true
      hooks.onPull()
    }
  }

  // A click lifts the sun a little, then pulls it all the way down.
  const swing = (now: number, dt: number) => {
    const isLifting = tug > 0 && now - tug < LIFT_LASTS
    const pulled = isLifting ? rest - 12 : rest + reach * 1.15
    const goal = tug ? pulled : rest
    const free = now < slowUntil ? GLIDE : REST
    const [stiff, damp] = tug ? (isLifting ? LIFT : TUG) : free
    speed += ((goal - long) * stiff - speed * damp) * dt
    long += speed * dt
    turn += (-angle * 26 - turn * 1.5) * dt
    angle += turn * dt
    if (tug && (long >= rest + reach * 0.9 || now - tug > TUG_LONGEST)) {
      tug = 0
      hooks.onPull()
      kick()
    }
  }

  const run = (now: number) => {
    const dt = Math.min(0.024, Math.max(0, now - last) / 1000 || 0.016)
    last = now
    if (hand) follow(hand)
    else swing(now, dt)
    draw()
    const isMoving =
      Math.abs(speed) > 1 ||
      Math.abs(rest - long) > 0.3 ||
      Math.abs(turn) > 0.004 ||
      Math.abs(angle) > 0.002
    const isBusy = hand || tug || isMoving
    frame = isBusy && !document.hidden && !signal.aborted ? requestAnimationFrame(run) : 0
  }

  const start = () => {
    if (frame || hooks.isPlain() || signal.aborted) return
    last = performance.now()
    frame = requestAnimationFrame(run)
  }

  const kick = (much = 0.55) => {
    turn += (Math.random() < 0.5 ? -1 : 1) * much * sway
    start()
  }

  const pull = () => {
    if (!hooks.isReady()) return
    if (hooks.isPlain()) return hooks.onPull()
    if (tug) return
    tug = performance.now()
    slowUntil = 0
    start()
  }

  const take = (e: PointerEvent) => {
    if (e.button || hand || hooks.isPlain()) return
    orb.setPointerCapture(e.pointerId)
    hand = { id: e.pointerId, x: e.clientX, from: e.clientY, y: long, dx: 0, dy: 0, far: 0 }
    isSpent = false
    slowUntil = 0
    root.classList.add('is-held')
    start()
  }

  const drag = (e: PointerEvent) => {
    if (!hand || e.pointerId !== hand.id) return
    hand.dx = e.clientX - hand.x
    hand.dy = e.clientY - hand.from
    hand.far = Math.max(hand.far, Math.hypot(hand.dx, hand.dy))
  }

  const drop = (e: PointerEvent) => {
    if (!hand || e.pointerId !== hand.id) return
    isDrag = hand.far > DRAG_FROM
    hand = null
    root.classList.remove('is-held')
    setTimeout(() => {
      isDrag = false
    }, 0)
    start()
  }

  // A finger moving down pulls the cord. A finger moving up scrolls the page as if the sun were not there.
  const listenToTouch = () => {
    let from: Touch | null = null
    let isPull: boolean | null = null
    orb.addEventListener(
      'touchstart',
      (e) => {
        from = e.touches[0]
        isPull = null
      },
      { passive: true, signal },
    )
    orb.addEventListener(
      'touchmove',
      (e) => {
        if (hooks.isPlain() || !from) return
        const dx = e.touches[0].clientX - from.clientX
        const dy = e.touches[0].clientY - from.clientY
        if (isPull === null && (dx || dy)) isPull = dy > 0 || Math.abs(dx) > -dy
        if (isPull && e.cancelable) e.preventDefault()
      },
      { passive: false, signal },
    )
  }

  const clear = () => {
    cancelAnimationFrame(frame)
    frame = 0
    hand = null
    tug = 0
    root.classList.remove('is-held')
    el.style.transform = ''
  }

  orb.addEventListener('pointerdown', take, { signal })
  orb.addEventListener('pointermove', drag, { signal })
  orb.addEventListener('pointerup', drop, { signal })
  orb.addEventListener('pointercancel', drop, { signal })
  listenToTouch()
  el.addEventListener(
    'keydown',
    (e) => {
      // Holding Enter would switch the light many times a second.
      if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault()
    },
    { signal },
  )
  el.addEventListener('click', () => !isDrag && pull(), { signal })
  document.addEventListener('visibilitychange', start, { signal })
  signal.addEventListener('abort', clear)

  return {
    el,
    orb,
    kick,
    clear,
    isHeld: () => Boolean(hand || tug),
    askew: () => Math.hypot(long - rest, Math.sin(angle) * long),
    sunOffset: () => ({ x: -Math.sin(angle) * long, y: Math.cos(angle) * long }),
    setSway: (much) => {
      sway = much
    },
    setReach: (px) => {
      reach = px
    },
    hang: (to, isNow = false) => {
      rest = to
      if (!isNow) return start()
      long = to
      speed = 0
      draw()
    },
    // Slow and without a bounce, for the sunrise and the moonset.
    glide: (from) => {
      slowUntil = performance.now() + GLIDE_LASTS
      speed = angle = turn = 0
      if (from !== undefined) long = from
      start()
    },
  }
}
