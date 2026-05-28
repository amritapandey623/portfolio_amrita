import { motion } from 'framer-motion'

const social = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/amrita-pandey-3s',
  },
  {
    label: 'Email',
    href: 'mailto:amritapandey3210@gmail.com',
  },
  {
    label: 'GitHub ',
    href: 'https://github.com/amritapandey623',
  },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-12 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
            Amrita Pandey
          </p>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Designed &amp; engineered as a modern portfolio stack — React, Tailwind,
            Framer Motion, Spring Boot, MongoDB.
          </p>
        </motion.div>
        <div className="flex flex-wrap gap-4">
          {social.map((s) => (
            <a
              key={s.href}
              href={s.href}
              {...(s.href.startsWith('mailto:')
                ? {}
                : { target: '_blank', rel: 'noreferrer' })}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-200 transition hover:border-[#C2185B]/50 hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Amrita Pandey. All rights reserved.
      </p>
    </footer>
  )
}
