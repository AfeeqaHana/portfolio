import { motion } from 'framer-motion'

// Drop-in replacement for the original `.reveal` IntersectionObserver pattern.
export default function Reveal({ children, delay = 0, className = '', style, as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay }}
    >
      {children}
    </MotionTag>
  )
}
