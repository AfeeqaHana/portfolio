import { motion } from 'framer-motion'
import { skills } from '../data/skills'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const pill = {
  hidden: { opacity: 0, y: -28, scale: 0.88 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="section-eyebrow">Expertise</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        >
          <div className="section-heading" style={{ color: 'var(--white)' }}>Skills.</div>
        </motion.div>

        <motion.div
          className="skills-tags"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          {skills.map(([name, cls], i) => (
            <motion.span key={i} className={`sk-pill ${cls}`} variants={pill}>
              {name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
