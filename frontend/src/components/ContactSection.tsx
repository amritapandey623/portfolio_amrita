import { type FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { submitContact, getApiErrorMessage } from '../lib/api'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setError(null)
    try {
      await submitContact({ name, email, message })
      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      setStatus('error')
      setError(getApiErrorMessage(err))
    }
  }

  return (
    <section id="contact" className="scroll-mt-28 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#ff4d94]">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
            Tell me about your next build
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">
             <code className="rounded bg-white/5 px-2 py-0.5 font-mono text-xs"></code>{' '}
         Reach me directly at{' '}
            <a
              href="mailto:amritapandey3210@gmail.com"
              className="text-[#ff9ec6] underline decoration-[#C2185B]/40 underline-offset-4 hover:text-white"
            >
              amritapandey3210@gmail.com
            </a>
            .
          </p>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass mx-auto max-w-2xl rounded-3xl p-8 md:p-10"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <label className="block text-sm text-slate-300">
              Name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none ring-0 transition focus:border-[#C2185B]/60 focus:bg-white/10"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm text-slate-300">
              Email
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-[#C2185B]/60 focus:bg-white/10"
                placeholder="you@domain.com"
              />
            </label>
          </div>
          <label className="mt-6 block text-sm text-slate-300">
            Message
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none transition focus:border-[#C2185B]/60 focus:bg-white/10"
              placeholder="Project goals, timeline, links…"
            />
          </label>

          {status === 'error' && error && (
            <p className="mt-4 text-sm text-rose-300" role="alert">
              {error}
            </p>
          )}
          {status === 'success' && (
            <p className="mt-4 text-sm text-emerald-300" role="status">
              Message sent — thank you! I&apos;ll get back to you shortly.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="glow-ring mt-8 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#C2185B] to-[#ff4d94] py-3 text-sm font-semibold text-white shadow-[0_16px_50px_rgba(194,24,91,0.45)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto md:px-12"
          >
            {status === 'loading' ? 'Sending…' : 'Send message'}
          </button>
        </motion.form>
      </div>
    </section>
  )
}
