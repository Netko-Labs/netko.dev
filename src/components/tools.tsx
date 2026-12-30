import { tools } from '@/content/tools'

export function Tools() {
  return (
    <section className="tools day" id="tools" aria-labelledby="tools-title">
      <h2 id="tools-title">
        <span>Tools we built</span> <span>along the&nbsp;way.</span>
      </h2>
      <ul>
        {tools.map(({ name, kind, text, href, linkLabel, icon }) => (
          <li key={name}>
            <img src={icon} alt="" width="104" height="104" />
            <div>
              <h3>
                <a href={href}>{name}</a>
              </h3>
              <p className="kind">{kind}</p>
            </div>
            <p>
              {text}{' '}
              <span className="source" aria-hidden="true">
                {linkLabel}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
