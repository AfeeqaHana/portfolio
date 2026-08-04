import { useState } from 'react'
import Reveal from './Reveal'

const SendIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg>
)

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    setStatus('sending')
    try {
      const res = await fetch('https://formsubmit.co/ajax/hanaafeeqa279@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          message: form.message.value,
          _subject: 'New message from portfolio website',
        }),
      })
      if (!res.ok) throw new Error('send failed')
      setStatus('sent')
      form.reset()
    } catch (err) {
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 3000)
  }

  const btnLabel = {
    idle: 'Send Message',
    sending: 'Sending…',
    sent: 'Message Sent ✓',
    error: 'Failed — try again',
  }[status]
  const btnBg = status === 'sent' ? '#4C8C5C' : status === 'error' ? '#C2554A' : undefined

  return (
    <section id="contact">
      <div className="section-inner">
        <Reveal><div className="section-eyebrow">Get in Touch</div></Reveal>

        {/* Big centered headline */}
        <Reveal className="contact-headline">
          <div className="contact-big">Let's <span>create.</span></div>
          <div className="contact-script">together, we build something great.</div>
        </Reveal>

        {/* Info bar */}
        <Reveal className="contact-meta-bar" delay={0.1}>
          <div className="contact-meta-item">
            <div className="contact-meta-label">Email</div>
            <div className="contact-meta-val">hanaafeeqa279@gmail.com</div>
          </div>
          <div className="contact-meta-sep" />
          <div className="contact-meta-item">
            <div className="contact-meta-label">Based In</div>
            <div className="contact-meta-val">Sri Lanka</div>
          </div>
          <div className="contact-meta-sep" />
          <div className="contact-meta-item">
            <div className="contact-meta-label">Status</div>
            <div className="contact-meta-val"><span className="dot-green" />Available for projects</div>
          </div>
        </Reveal>

        {/* Form + sidebar */}
        <Reveal className="contact-inner" delay={0.2}>
          <div className="contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
              <textarea rows="5" name="message" placeholder="Tell me about your project..." required />
              <button
                type="submit"
                className="btn-send"
                style={{ background: btnBg, pointerEvents: status === 'sending' ? 'none' : undefined }}
              >
                {btnLabel}
                {status === 'idle' && <SendIcon />}
              </button>
            </form>
          </div>

          <div className="contact-right">
            <div className="contact-info">
              <div className="contact-info-label">Direct Email</div>
              <div className="contact-info-val">hanaafeeqa279@gmail.com</div>
            </div>
            <div className="contact-info">
              <div className="contact-info-label">Location</div>
              <div className="contact-info-val">Colombo, Sri Lanka</div>
            </div>
            <div className="contact-info">
              <div className="contact-info-label">Availability</div>
              <div className="contact-info-val"><span className="dot-green" />Open to projects</div>
            </div>
            <a href="/assets/documents/AFEEQA HANA CV.pdf" download className="cv-download-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
              Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
