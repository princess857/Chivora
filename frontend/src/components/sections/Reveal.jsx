import { LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react'

function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  once = true,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={className}
        initial={shouldReduceMotion ? false : { opacity: 0, y }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once, amount: 0.14 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.68,
          delay: shouldReduceMotion ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </m.div>
    </LazyMotion>
  )
}

export default Reveal
