import { useState } from 'react'
import { profile } from '../data'
import './Contact.css'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    e.target.reset()
  }

  return (
    <section id="contact" className="section contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container contact__inner">
        <div className="contact__copy reveal">
          <span className="eyebrow">Contact</span>
          <h2 className="section__title">
            Got a community to grow or protect?
          </h2>
          <p className="section__sub">
            Tell me about your project, your goals, and where things feel stuck.
            I&apos;ll get back within 24 hours.
          </p>

          <a href={`mailto:${profile.email}`} className="contact__email">
            {profile.email}
          </a>

          <ul className="contact__socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  <span>{s.label}</span>
                  <span className="contact__handle">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact__form reveal" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Satoshi N." required />
          </div>
          <div className="contact__field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@project.xyz"
              required
            />
          </div>
          <div className="contact__field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="A little about your community and what you need..."
              required
            />
          </div>

          <button type="submit" className="btn btn--primary contact__submit">
            Send message
          </button>

          {sent && (
            <p className="contact__success">
              Thanks — your message is queued. I&apos;ll reply within 24 hours.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
