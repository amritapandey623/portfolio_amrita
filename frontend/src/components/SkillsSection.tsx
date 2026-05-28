import { motion } from 'framer-motion'
import type { Skill } from '../types/models'

type Props = {
  skills: Skill[]
  loading: boolean
  error?: string | null
}

const fallback: Skill[] = [
  { id: 'f1', name: 'React / TypeScript', level: 90 },
  { id: 'f2', name: 'Java / Spring Boot', level: 85 },
  { id: 'f3', name: 'MongoDB / REST', level: 82 },
  { id: 'f4', name: 'UI / Motion', level: 78 },
]

export function SkillsSection({ skills, loading, error }: Props) {
  const list = skills.length ? skills : fallback
  const showFallbackNote = Boolean(error) || (!loading && !skills.length)

  return (
    <section id="skills" className="scroll-mt-28 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#ff4d94]">
              Skills
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
              Tools I reach for daily
            </h2>
          </div>
          {showFallbackNote && (
            <p className="max-w-md text-sm text-amber-200/80">
              {error
                ? 'Showing local highlights — API unavailable.'
                : 'Sample proficiency levels.'}
            </p>
          )}
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {loading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="glass h-28 animate-pulse rounded-2xl border border-white/5"
              />
            ))}
          {!loading &&
            list.map((s, idx) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-slate-100">{s.name}</p>
                  <span className="font-mono text-xs text-slate-500">{s.level}%</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/5 neo-inset">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#C2185B] to-[#ff4d94]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(100, Math.max(0, s.level))}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  )
}
