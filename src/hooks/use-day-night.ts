import { useEffect, useRef } from 'react'
import { startDayNight } from '@/lib/day-night/stage'

export function useDayNight() {
  const page = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!page.current) return
    const running = new AbortController()
    startDayNight(page.current, running.signal)
    return () => running.abort()
  }, [])

  return page
}
