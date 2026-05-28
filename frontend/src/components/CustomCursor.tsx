import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 500, damping: 35, mass: 0.2 })
  const sy = useSpring(y, { stiffness: 500, damping: 35, mass: 0.2 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    setEnabled(fine)
    if (!fine) return

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-screen"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
    >
      <div className="h-8 w-8 rounded-full border border-white/30 bg-[radial-gradient(circle_at_30%_30%,rgba(255,77,148,0.55),transparent_65%)] shadow-[0_0_24px_rgba(194,24,91,0.55)]" />
    </motion.div>
  )
}
