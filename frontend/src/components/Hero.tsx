import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center px-4 pb-24 pt-32 md:px-8"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
      >
        <div className="max-w-2xl space-y-6">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-slate-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C2185B] shadow-[0_0_12px_#C2185B]" />
            B.Tech CSE · KIPM College of Engineering &amp; Technology
          </motion.p>
          <motion.h1
            variants={item}
            className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            <span className="text-gradient">Amrita Pandey - Google Student Ambasaddor 2026</span>
            <br />
            <span className="text-slate-100">Full-stack developer · Java &amp; React.</span>
          </motion.h1>
          <motion.p
            variants={item}
            className="max-w-xl text-lg text-slate-400 md:text-xl"
          >
            Junior Java Developer (Yuva Intern). I ship clear UIs and solid Spring Boot APIs —
            from REST services to MongoDB-backed features.
          </motion.p>
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="glow-ring inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#C2185B] to-[#ff4d94] px-8 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(194,24,91,0.45)] transition hover:brightness-110"
            >
              View work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-3 text-sm font-medium text-slate-100 backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              Let&apos;s talk
            </a>
          </motion.div>
          <motion.p variants={item} className="text-sm text-slate-500">
            <a
              href="mailto:amritapandey3210@gmail.com"
              className="text-slate-300 underline decoration-white/15 underline-offset-4 transition hover:text-white"
            >
              amritapandey3210@gmail.com
            </a>
            <span className="mx-2 text-slate-600">·</span>
            <a
              href="https://www.linkedin.com/in/amrita-pandey-3s"
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 underline decoration-white/15 underline-offset-4 transition hover:text-white"
            >
              LinkedIn
            </a>
          </motion.p>
        </div>

        <motion.div
          variants={item}
          className="relative mt-8 lg:mt-0 lg:w-[380px]"
        >
          <div className="glass neo-inset relative overflow-hidden rounded-3xl p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(194,24,91,0.35),transparent_55%)]" />
            <div className="relative space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                Signature stack
              </p>
              <ul className="space-y-3 text-sm text-slate-200">
                {['React.js · JavaScript · Tailwind', 'Spring Boot · REST · MySQL · MongoDB', 'DSA · OOP · Git & GitHub'].map(
                  (line) => (
                    <li
                      key={line}
                      className="flex items-center gap-3 border-b border-white/5 pb-3 last:border-0"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2185B]" />
                      {line}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
          <motion.div
            className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,77,148,0.7),transparent_70%)] blur-2xl"
            animate={{ rotate: [0, 8, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-white/15 p-1">
          <motion.span
            className="mt-1 h-2 w-1 rounded-full bg-white/70"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
