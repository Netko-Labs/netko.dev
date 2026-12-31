import { Still } from '@/components/day-night/actors'
import { github, netkoCloud } from '@/content/links'
import type { LayerProps } from '@/types'

export function Hero() {
  return (
    <section className="beat hero day is-on">
      <div className="say">
        <h1>
          <span>We’re building</span> <span>the computer</span> <span>AI agents</span>{' '}
          <span>work on.</span>
        </h1>
        <p className="hint">
          <span className="live">Pull down the sun,</span>
          <span className="flat by-day">Press the sun,</span>
          <span className="flat by-night">Press the moon,</span> <span>or just scroll.</span>
        </p>
      </div>
      <Still scene="day" />
    </section>
  )
}

export function Dark() {
  return (
    <section className="beat dark night">
      <div className="say">
        <h2>
          <span>You log off.</span> <span>They don’t.</span>
        </h2>
        <p>Here’s what they work on, layer by&nbsp;layer.</p>
      </div>
      <Still scene="dark" />
    </section>
  )
}

export function LayerScreen({ layer }: LayerProps) {
  const { id, name, role, text, href, linkLabel, icon, nightIcon } = layer
  return (
    <article className={`beat layer ${id} night`}>
      <div className="say">
        <h2>
          <img
            className={nightIcon && 'by-day'}
            src={icon}
            alt=""
            width="120"
            height="120"
          />
          {nightIcon && (
            <img className="by-night" src={nightIcon} alt="" width="120" height="120" />
          )}
          <a href={href}>{name}</a>
        </h2>
        <p className="role">{role}</p>
        <p>{text}</p>
        <a className="where" href={href} tabIndex={-1} aria-hidden="true">
          {linkLabel}
        </a>
      </div>
      <Still scene={id} />
    </article>
  )
}

export function Whole() {
  return (
    <section className="beat whole night">
      <div className="say">
        <h2>
          <span>An agent needs</span>{' '}
          <span>
            the whole <br className="narrow" />
            computer.
          </span>{' '}
          <span>So we’re building</span> <span>every layer.</span>
        </h2>
      </div>
      <Still scene="whole" />
    </section>
  )
}

export function Morning() {
  return (
    <section className="beat morning day">
      <div className="say">
        <h2>
          <span>
            Go<i className="o">o</i>d
          </span>{' '}
          <span className="by-day">morning.</span>
          <span className="by-night">night.</span>
        </h2>
        <p>
          You closed your laptop. Your agents kept going, each on its own DashiOs&nbsp;computer.
        </p>
        <p className="doors">
          <a className="go" href={netkoCloud}>
            Go to netko.cloud
          </a>{' '}
          <a className="github" href={github}>
            GitHub
          </a>
        </p>
      </div>
      <Still scene="morning" />
    </section>
  )
}
