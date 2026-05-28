import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  show: boolean
}

export function LoadingOverlay({ show }: Props) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050814]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              className="h-16 w-16 rounded-full border-2 border-white/10 border-t-[#C2185B]"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <motion.p
              className="font-mono text-xs uppercase tracking-[0.35em] text-slate-400"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              Loading portfolio
            </motion.p>
            <div className="pointer-events-none absolute inset-0 -z-10 blur-3xl">
              <div className="mx-auto h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(194,24,91,0.55),transparent_70%)]" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
