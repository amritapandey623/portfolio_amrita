import { motion } from 'framer-motion'
import type { About } from '../types/models'

type Props = {
  about: About | null
  loading: boolean
}

export function AboutSection({ about, loading }: Props) {
  return (
    <section id="about" className="scroll-mt-28 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#ff4d94]">
              About
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
              Code with clarity. Design with intent.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">
              {loading && (
                <span className="block h-24 animate-pulse rounded-xl bg-white/5" />
              )}
              {!loading && about && (
                <>
                  {about.bio.split('\n').map((p, i) => (
                    <span key={i} className="mb-4 block last:mb-0">
                      {p}
                    </span>
                  ))}
                </>
              )}
              {!loading && !about && (
                <span>
                  I&apos;m a developer who cares about performance, accessibility, and
                  delightful micro-interactions — the details users feel more than they
                  see.
                </span>
              )}
            </p>
            {about?.resumeLink ? (
              <a
                href={about.resumeLink}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#ff9ec6] hover:text-white"
              >
                Download résumé
                <span aria-hidden>→</span>
              </a>
            ) : null}
          </div>

          <div className="glass relative overflow-hidden rounded-3xl p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(194,24,91,0.35),transparent_55%)]" />
            <dl className="relative space-y-6">
              {[
                { k: 'Focus', v: 'Product-grade web apps & APIs' },
                { k: 'Principles', v: 'Clarity, performance, empathy' },
                { k: 'Currently', v: 'Shipping polished UI with motion' },
              ].map((row) => (
                <div key={row.k} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                    {row.k}
                  </dt>
                  <dd className="mt-2 text-lg text-slate-100">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
