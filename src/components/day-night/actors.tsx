import { Mug, Thing } from '@/components/day-night/drawings'
import { Laptop } from '@/components/laptop'
import { CREWS, EVERYONE, EVERYTHING, THINGS } from '@/lib/day-night/scenes'
import type { FigureProps, StillProps } from '@/types'

function Figure({ colour, hasMug, isAway, ...laptop }: FigureProps) {
  return (
    <span className={`who ${colour}${isAway ? ' is-away' : ''}`}>
      <span>
        <Laptop colour={colour} {...laptop} />
        {hasMug && <Mug />}
      </span>
    </span>
  )
}

/** The laptops of the live stage. The engine in lib/day-night moves them, so React must not re-render them. */
export function Cast() {
  return (
    <div className="cast at-day" aria-hidden="true">
      {EVERYONE.map((colour) => (
        <Figure
          key={colour}
          colour={colour}
          hasMug={colour === 'purple'}
          isAway={colour !== 'purple'}
          isOnLight
        />
      ))}
      {EVERYTHING.map((name) => (
        <Thing key={name} name={name} />
      ))}
    </div>
  )
}

/** One scene as a drawing, for reduced motion, low windows and readers without JavaScript. */
export function Still({ scene }: StillProps) {
  const isDay = scene === 'day' || scene === 'morning'
  return (
    <div className={`still at-${scene}`} aria-hidden="true">
      {CREWS[scene].map((colour) => (
        <Figure
          key={colour}
          colour={colour}
          hasMug={colour === 'purple' && scene !== 'dark'}
          isShut={colour === 'purple' && scene === 'cloud'}
          isOnLight={isDay}
        />
      ))}
      {THINGS[scene]?.map((name) => (
        <Thing key={name} name={name} />
      ))}
    </div>
  )
}
