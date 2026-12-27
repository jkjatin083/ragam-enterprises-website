import { motion, useScroll, useSpring, useTransform } from 'motion/react'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  const headLeft = useTransform(scaleX, [0, 1], ['0%', '100%'])

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="bg-rainbow-line fixed inset-x-0 top-0 z-[70] h-[3px] origin-left shadow-[0_0_18px_rgba(43,212,200,0.6)]"
        style={{ scaleX }}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none fixed top-0 z-[71] hidden h-[3px] w-10 -translate-x-full rounded-full bg-white/85 blur-[1.5px] lg:block"
        style={{ left: headLeft }}
      />
    </>
  )
}
