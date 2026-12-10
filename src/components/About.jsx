import './About.css'

const facts = [
  { label: 'Timezone', value: 'GMT+1 · global coverage' },
  { label: 'Languages', value: 'English · French' },
  { label: 'Chains', value: 'Ethereum · L2s · Solana' },
  { label: 'Availability', value: 'Full-time · retainer' },
]

export default function About() {
  return (
    <section id="about" className="section section--light about">
      <div className="container about__inner">
        <div className="about__left reveal">
          <span className="eyebrow">About</span>
          <h2 className="section__title">
            A steady hand for fast-moving communities.
          </h2>
          <p className="section__sub">
            I&apos;m RemyFreds — a Web3 community manager, moderator, and ambassador.
            For six years I&apos;ve been the layer between a project and its people:
            welcoming newcomers, defusing FUD, stopping scams, and keeping the
            conversation human while the tech scales.
          </p>
          <p className="section__sub">
            My approach is simple — clear rules, fast response, genuine care. I
            build moderation systems that protect members and community rituals
            that make people want to stay.
          </p>
          <a href="#contact" className="btn btn--primary about__cta">
            Start a conversation
          </a>
        </div>

        <div className="about__facts reveal">
          {facts.map((f) => (
            <div key={f.label} className="about__fact">
              <span className="about__fact-label">{f.label}</span>
              <span className="about__fact-value">{f.value}</span>
            </div>
          ))}
          <div className="about__note">
            <span className="about__note-mark">“</span>
            Communities don&apos;t scale on vibes alone — they scale on trust,
            structure, and showing up every single day.
          </div>
        </div>
      </div>
    </section>
  )
}
