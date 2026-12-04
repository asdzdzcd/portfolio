import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CornerDownLeft, Info } from 'lucide-react'
import { corpus, suggestedQuestions } from '../data/profile'
import { createIndex, highlight, search } from '../lib/search'
import { Reveal, SectionHeader } from './ui'

const STEPS = ['Parse', 'Search', 'Rank', 'Cite']
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

function Marked({ text, terms }) {
  return highlight(text, terms).map((p, i) => (p.hit ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>))
}

export default function AskApi() {
  const index = useMemo(() => createIndex(corpus), [])
  const [q, setQ] = useState(suggestedQuestions[0])
  const [step, setStep] = useState(-1)
  const [res, setRes] = useState(() => ({ ...search(index, suggestedQuestions[0]), ms: 0, query: suggestedQuestions[0] }))
  const [busy, setBusy] = useState(false)
  const run = useRef(0)

  async function ask(query) {
    const text = (query ?? q).trim()
    if (!text) return
    setQ(text)
    const id = ++run.current
    setBusy(true)
    const t0 = performance.now()
    const out = search(index, text, 3)
    const ms = Math.max(1, Math.round(performance.now() - t0))
    for (let i = 0; i < STEPS.length; i++) {
      setStep(i)
      await wait(170)
      if (id !== run.current) return
    }
    setRes({ ...out, ms, query: text })
    setStep(STEPS.length)
    setBusy(false)
  }

  const found = res.results.length > 0

  return (
    <section id="ask" className="mx-auto max-w-7xl px-6 lg:px-8 pt-32">
      <SectionHeader
        index="02"
        eyebrow="Live Resume Console"
        title={
          <>
            Don&apos;t take my word. <span className="text-gradient">Query the API.</span>
          </>
        }
        sub="Ask anything a hiring manager would. Answers come straight from my resume and projects, with sources."
      />

      <Reveal className="grid lg:grid-cols-[1.25fr_1fr] gap-5">
        {/* Request + response */}
        <div className="glass rounded-2xl p-5 sm:p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              ask()
            }}
            className="flex items-center gap-2 rounded-xl border border-line-strong bg-surface-solid p-1.5 focus-within:border-[color-mix(in_srgb,var(--cyan)_60%,transparent)] transition-colors"
          >
            <span className="hidden sm:inline font-mono text-xs px-2.5 py-1.5 rounded-lg bg-[color-mix(in_srgb,var(--cyan)_12%,transparent)] text-cyan-ink shrink-0">GET /api/ask?q=</span>
            <label htmlFor="ask-input" className="sr-only">
              Your question
            </label>
            <input
              id="ask-input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ask about AWS, APIs, testing…"
              className="flex-1 min-w-0 bg-transparent outline-none px-2 text-sm font-mono placeholder:text-muted"
              autoComplete="off"
            />
            <button type="submit" disabled={busy} className="btn btn-primary h-9 px-4 text-[13px] disabled:opacity-60">
              Send <CornerDownLeft size={14} />
            </button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            {suggestedQuestions.map((s) => (
              <button
                key={s}
                onClick={() => ask(s)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  res.query === s ? 'border-[color-mix(in_srgb,var(--cyan)_60%,transparent)] text-cyan-ink bg-[color-mix(in_srgb,var(--cyan)_8%,transparent)]' : 'border-line text-muted hover:text-ink hover:border-line-strong'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-y border-line py-3">
            <ol className="flex items-center gap-1.5 sm:gap-2 font-mono text-[11px]">
              {STEPS.map((s, i) => {
                const on = busy ? i === step : step >= STEPS.length || step === -1
                const done = busy && i < step
                return (
                  <li key={s} className="flex items-center gap-1.5 sm:gap-2">
                    <span
                      className={`px-2 py-1 rounded-md transition-all duration-200 ${
                        on && busy
                          ? 'bg-cyan text-[#05070d] shadow-[0_0_18px_-2px_var(--cyan)]'
                          : done || (!busy && on)
                            ? 'text-cyan-ink bg-[color-mix(in_srgb,var(--cyan)_10%,transparent)]'
                            : 'text-muted'
                      }`}
                    >
                      {s}
                    </span>
                    {i < STEPS.length - 1 && <span className="text-muted">→</span>}
                  </li>
                )
              })}
            </ol>
            <span className={`font-mono text-[11px] ${found ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'}`}>
              {busy ? '…' : found ? `200 OK · ${res.ms}ms` : '404 · no match'}
            </span>
          </div>

          <p className="mt-5 font-mono text-[11px] text-muted tracking-wider">RESPONSE PAYLOAD</p>
          <div className="mt-2 min-h-[150px]">
            <AnimatePresence mode="wait">
              <motion.div key={res.query + busy} initial={{ opacity: 0, y: 8 }} animate={{ opacity: busy ? 0.35 : 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                {found ? (
                  <ul className="space-y-3 text-[15px] leading-relaxed">
                    {res.results.map((r, i) => (
                      <li key={i} className="flex gap-2">
                        <span>
                          {r.text}{' '}
                          <sup className="font-mono text-[10px] px-1 py-0.5 rounded bg-[color-mix(in_srgb,var(--cyan)_15%,transparent)] text-cyan-ink">[{i + 1}]</sup>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">
                    Nothing in my resume matches that yet. Try asking about AWS, REST APIs, testing, SQL or a specific project, or{' '}
                    <a href="#contact" className="text-cyan-ink underline underline-offset-4">
                      just ask me directly
                    </a>
                    .
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-5 flex gap-2 text-xs text-muted">
            <Info size={14} className="shrink-0 mt-0.5" />
            Runs in your browser with BM25 keyword search over my resume. No language model writes these answers, so nothing is made up.
          </p>
        </div>

        {/* Evidence */}
        <div className="glass rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold">Evidence</h3>
            <span className="font-mono text-[11px] text-muted">{res.results.length} sources matched</span>
          </div>
          <div className="mt-5 space-y-3">
            <AnimatePresence mode="popLayout">
              {res.results.map((r, i) => (
                <motion.article
                  key={res.query + i}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-xl border border-line bg-surface-solid p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-cyan-ink">
                      [{i + 1}] {r.source}
                    </p>
                    <span className="font-mono text-[11px] text-muted">score {r.score.toFixed(2)}</span>
                  </div>
                  <div className="mt-2 h-1 rounded-full bg-surface-hi overflow-hidden">
                    <motion.div className="h-full bg-gradient-brand" initial={{ width: 0 }} animate={{ width: `${Math.min(100, (r.score / res.results[0].score) * 100)}%` }} transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }} />
                  </div>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    &ldquo;
                    <Marked text={r.text} terms={res.terms} />
                    &rdquo;
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
            {!found && <p className="text-sm text-muted">No sources for this query.</p>}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
