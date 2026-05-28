import { motion } from 'framer-motion'

const timeline = [
  {period:'Google Student Ambassador Program — 2026', 
  title: 'Google Student Ambassador',
  body: 'Selected as a Google Student Ambassador, representing Google at KIPM College of Engineering & Technology. Organized workshops and events to promote Google technologies and foster a vibrant tech community on campus.'

  },
  {
    period: 'Internship — Yuva Intern',
    title: 'Junior Java Developer',
    body: 'Engineered scalable Java applications with OOP, debugging, and code reviews — improving reliability and maintainability through clean coding standards.',
  },
  {
    period: '2023 — 2027 · Education',
    title: 'B.Tech, Computer Science & Engineering',
    body: 'KIPM College Of Engineering and Technology, GIDA, Gorakhpur — CGPA 8.5. Coursework across DSA, OS, DBMS, and software design, applied in full-stack projects.',
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#ff4d94]">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
            Journey &amp; education
          </h2>
        </motion.div>

        <div className="relative space-y-8 border-l border-white/10 pl-8">
          <div className="absolute left-0 top-2 h-full w-px bg-gradient-to-b from-[#C2185B] via-white/20 to-transparent" />
          {timeline.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative"
            >
              <span className="absolute -left-[39px] top-2 h-3 w-3 rounded-full border border-[#C2185B] bg-[#0A0F2C] shadow-[0_0_16px_rgba(194,24,91,0.8)]" />
              <div className="glass rounded-2xl p-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                  {item.period}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-slate-400">{item.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
