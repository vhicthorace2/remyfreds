import { experience, skills } from '../data'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="experience__head reveal">
          <span className="eyebrow">Track record</span>
          <h2 className="section__title">Where I&apos;ve made an impact.</h2>
        </div>

        <div className="experience__layout">
          <ol className="timeline">
            {experience.map((item) => (
              <li key={item.role} className="timeline__item reveal">
                <span className="timeline__dot" />
                <span className="timeline__period">{item.period}</span>
                <h3 className="timeline__role">{item.role}</h3>
                <span className="timeline__org">{item.org}</span>
                <p className="timeline__desc">{item.desc}</p>
              </li>
            ))}
          </ol>

          <aside className="experience__side reveal">
            <h3 className="experience__side-title">Tools I live in</h3>
            <ul className="chips">
              {skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            <div className="experience__highlight">
              <span className="experience__highlight-num">24/7</span>
              <p>Moderation coverage across timezones, with documented escalation paths.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
