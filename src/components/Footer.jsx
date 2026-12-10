import { profile, navLinks } from '../data'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__brand-dot" />
          <span>{profile.name}</span>
        </div>

        <nav className="footer__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <p className="footer__copy">
          © {year} {profile.name}. Built for Web3 communities.
        </p>
      </div>
    </footer>
  )
}
