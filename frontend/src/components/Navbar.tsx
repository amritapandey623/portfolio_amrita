import { motion } from 'framer-motion'
import avatar from '../assets/avatar.jpg'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 md:px-8"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[rgba(10,15,44,0.65)] px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <a
          href="#top"
          className="inline-flex items-center"
        >
          <img
            src={avatar}
            alt=""
            className="h-18 w-18 rounded-full object-cover ring-1 ring-white/20"
            loading="lazy"
          />
        </a>
        <ul className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="https://drive.google.com/file/d/1RT4LlPaSLaq1ozZRZ_s2SL1mLQwEZfHi/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-gradient-to-r from-[#C2185B] to-[#ff4d94] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[#C2185B]/30 transition hover:brightness-110"
          >
            Download Resume
          </a>
          <a
            href="mailto:amritapandey3210@gmail.com"
            className="hidden rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white/90 transition hover:border-[#C2185B]/60 hover:bg-[#C2185B]/15 sm:inline-flex"
          >
            Email
          </a>
          <a
            href="https://github.com/amritapandey623"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition hover:border-[#C2185B]/60 hover:bg-[#C2185B]/15"
          >
            GitHub
          </a>
        </div>
      </nav>
    </motion.header>
  )
}
