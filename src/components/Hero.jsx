import { profile, stats } from '../data'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__grid-lines" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__badge">
            <span className="hero__pulse" />
            Available for new communities
          </span>

          <h1 className="hero__title">
            Building communities
            <br />
            that <span className="hero__accent">actually last.</span>
          </h1>

          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">
              Work with me
            </a>
            <a href="#services" className="btn btn--ghost">
              What I do
            </a>
          </div>

          <ul className="hero__socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className="hero__card reveal">
          <div className="hero__card-head">
            <span className="hero__card-dot" />
            <span className="hero__card-dot" />
            <span className="hero__card-dot hero__card-dot--red" />
            <span className="hero__card-file">community_status.log</span>
          </div>
          <div className="hero__card-body">
            <p>
              <span className="hero__k">role</span> {profile.role}
            </p>
            <p>
              <span className="hero__k">base</span> {profile.location}
            </p>
            <p>
              <span className="hero__k">uptime</span> 24 / 7 coverage
            </p>
            <p>
              <span className="hero__k">focus</span> safety · culture · growth
            </p>
            <p className="hero__card-line">
              <span className="hero__k">status</span>
              <span className="hero__ok">● online</span>
            </p>
          </div>
        </aside>
      </div>

      <div className="container hero__stats">
        {stats.map((s) => (
          <div key={s.label} className="hero__stat">
            <span className="hero__stat-value">{s.value}</span>
            <span className="hero__stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
