import { FIRST_MOON } from '@/lib/day-night/moon'

export function SunCord() {
  return (
    <div className="rig">
      <div className="hook">
        <button className="cord" type="button" role="switch" aria-checked="true" aria-label="Lights">
          <span className="line" />
          <span className="orb">
            <svg className="moon" viewBox="0 0 100 100" aria-hidden="true">
              <path fill="#fff" d={FIRST_MOON} />
              <circle cx="50" cy="50" r="45.85" fill="none" stroke="#fff" strokeWidth="8.3" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  )
}
