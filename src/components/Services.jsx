import { services } from '../data'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="services__head reveal">
          <span className="eyebrow">What I do</span>
          <h2 className="section__title">
            Everything a community needs to feel alive — and safe.
          </h2>
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <article key={s.title} className="service reveal">
              <span className="service__index">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__desc">{s.desc}</p>
              <ul className="service__points">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
