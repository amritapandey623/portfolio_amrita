import { motion } from 'framer-motion'
import type { Project } from '../types/models'

type Props = {
  projects: Project[]
  loading: boolean
  error?: string | null
}

export function ProjectsSection({ projects, loading, error }: Props) {
  return (
    <section id="projects" className="scroll-mt-28 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#ff4d94]">
            Projects
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
            Selected work
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            
          </p>
          {error && (
            <p className="mt-4 text-sm text-rose-300">
              {error} — 
            </p>
          )}
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {loading &&
            Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="glass h-96 animate-pulse rounded-3xl border border-white/5"
              />
            ))}

          {!loading &&
            projects.map((p, idx) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.55 }}
                className="group glass flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80'}
                    alt=""
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F2C] via-transparent to-transparent opacity-90" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {p.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.techStack?.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.githubLink ? (
                      <a
                        href={p.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition hover:border-[#C2185B]/50 hover:bg-[#C2185B]/10"
                      >
                        GitHub
                      </a>
                    ) : null}
                    {p.liveLink ? (
                      <a
                        href={p.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-gradient-to-r from-[#C2185B] to-[#ff4d94] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[#C2185B]/30"
                      >
                        Live demo
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}

          {!loading && projects.length === 0 && (
            <p className="text-slate-400">
              No projects yet — seed your MongoDB `projects` collection or restart the
              API to run the demo initializer.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
