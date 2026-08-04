const NAV = [
  ['#about', 'About'], ['#work', 'Work'], ['#experience', 'Experience'],
  ['#skills', 'Skills'], ['#contact', 'Contact'],
]

const SOCIALS = [
  ['https://www.behance.net/afeeqahana', 'sc-behance', 'Behance', '/assets/images/behance.jpg'],
  ['https://dribbble.com/Afeeqa', 'sc-dribbble', 'Dribbble', '/assets/images/dribbble.png'],
  ['https://github.com/AfeeqaHana', 'sc-github', 'GitHub', '/assets/images/github.jpg'],
  ['https://www.linkedin.com/in/afeeqa-hana-60573b231/', 'sc-linkedin', 'LinkedIn', '/assets/images/linkedin.png'],
]

export default function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <div className="foot-brand">
          <div className="foot-logo">Afeeqa<span style={{ fontWeight: 900, color: 'var(--red)' }}>.</span></div>
          <div className="foot-tagline">UI/UX Designer · Developer · Creator<br />Based in Sri Lanka. Open to new projects.</div>
        </div>
        <div className="foot-nav-group">
          <div className="foot-nav-col">
            <h4>Navigate</h4>
            {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </div>
          <div className="foot-nav-col">
            <h4>Connect</h4>
            <div className="foot-socials">
              {SOCIALS.map(([href, cls, title, img]) => (
                <a key={cls} href={href} target="_blank" rel="noreferrer" className={`foot-social ${cls}`} title={title}>
                  <img src={img} alt={title} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="foot-bottom">
        <div className="foot-copy">© 2026 Afeeqa<span style={{ fontWeight: 900, color: 'var(--red)' }}>.</span> — All rights reserved</div>
        <div className="foot-copy">Designed &amp; Built with ♥</div>
      </div>
    </footer>
  )
}
