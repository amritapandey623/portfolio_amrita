import { motion } from 'framer-motion'

export function GradientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-1/4 top-[-20%] h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(194,24,91,0.45),transparent_65%)] blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-1/4 bottom-[-10%] h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.35),transparent_70%)] blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,44,0.2),#0A0F2C_55%,#070a1c)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22 viewBox=%220 0 40 40%22%3E%3Cg fill=%22none%22 stroke=%22rgba(255,255,255,0.04)%22 stroke-width=%221%22%3E%3Cpath d=%22M0 40h40M40 0v40%22/%3E%3C/g%3E%3C/svg%3E')]" />
    </div>
  )
}
