import { motion } from 'framer-motion'

const BULLETS = [
  'Developed and maintained features for the Certificate & Badge Management System, ensuring efficient and bug-free functionality',
  'Collaborated with the team to design and implement user-friendly interfaces using Figma and translated them into functional web components',
  'Conducted testing and debugging of applications, improving system reliability and performance',
]

const viewport = { once: true, amount: 0.3 }

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="section-eyebrow">Work History</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        >
          <div className="section-heading">Experience.</div>
        </motion.div>

        <div className="exp-timeline">
          <div className="exp-single">
            <div className="exp-left exp-left--animated" style={{ position: 'relative', borderRight: 'none' }}>
              {/* animated vertical line */}
              <motion.div
                style={{ position: 'absolute', top: 0, right: -2, width: 2, height: '100%', background: 'var(--border)', transformOrigin: 'top center', zIndex: 3 }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={viewport}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
              {/* animated dot */}
              <motion.div
                style={{ position: 'absolute', right: -9, top: 8, width: 16, height: 16, borderRadius: '50%', background: 'var(--red)', zIndex: 4 }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewport}
                transition={{ duration: 0.4, ease: 'backOut', delay: 0.75 }}
              />
              <motion.div
                className="exp-duration"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewport}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.8 }}
              >
                Nov 2024 – May 2025
              </motion.div>
              <motion.div
                className="exp-badge"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewport}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.92 }}
              >
                Internship
              </motion.div>
            </div>

            <motion.div
              className="exp-content"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewport}
              transition={{ duration: 0.65, ease: 'easeOut', delay: 0.5 }}
            >
              <div className="exp-title">Software Engineer Intern</div>
              <div className="exp-subtitle">Trace Theory to Trade, Colombo, Sri Lanka</div>
              <div className="exp-body">
                Developed and maintained features for the Certificate &amp; Badge Management System,
                ensuring efficient and bug-free functionality across the platform.
              </div>
              <div className="exp-bullets">
                {BULLETS.map((b, i) => (
                  <div className="exp-bullet" key={i}>{b}</div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
