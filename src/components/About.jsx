import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { about, snapshot } from '../data/profile'
import { Reveal, SectionHeader, spotlightHandlers } from './ui'

export function Snapshot() {
  return (
    <section id="snapshot" className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 mt-4 lg:-mt-4">
      <Reveal className="glass rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--border)]">
        {snapshot.map((s) => (
          <div key={s.label} className="p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-ink">{s.label}</p>
            <p className="mt-2 font-display text-lg font-semibold leading-snug">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.note}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}

// JSON card that "types" itself in when scrolled into view
function JsonCard() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const entries = Object.entries(about.json)
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (!inView) return
    let n = 0
    const id = setInterval(() => {
      n += 1
      setShown(n)
      if (n >= entries.length) clearInterval(id)
    }, 140)
    return () => clearInterval(id)
  }, [inView, entries.length])

  const val = (v) => {
    if (typeof v === 'boolean') return <span className="text-violet-ink">{String(v)}</span>
    if (Array.isArray(v))
      return (
        <>
          [
          {v.map((x, i) => (
            <span key={x}>
              <span className="text-emerald-600 dark:text-emerald-300">&quot;{x}&quot;</span>
              {i < v.length - 1 && ', '}
            </span>
          ))}
          ]
        </>
      )
    return <span className="text-emerald-600 dark:text-emerald-300">&quot;{v}&quot;</span>
  }

  return (
    <div ref={ref} className="glass rounded-2xl overflow-hidden spotlight" {...spotlightHandlers()}>
      <div className="flex items-center justify-between px-4 h-11 border-b border-line">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-xs text-muted">developer.profile.json</span>
        <span className="font-mono text-[10px] text-muted">UTF-8</span>
      </div>
      <pre className="p-5 sm:p-6 font-mono text-[12.5px] sm:text-[13px] leading-7 overflow-x-auto">
        <code>
          <span className="text-muted">{'{'}</span>
          {entries.slice(0, shown).map(([k, v], i) => (
            <div key={k} className="pl-5">
              <span className="text-cyan-ink">&quot;{k}&quot;</span>
              <span className="text-muted">: </span>
              {val(v)}
              {i < entries.length - 1 && <span className="text-muted">,</span>}
            </div>
          ))}
          {shown < entries.length && <span className="pl-5 inline-block w-2 h-4 align-middle bg-cyan animate-pulse" />}
          <div className="text-muted">{'}'}</div>
        </code>
      </pre>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 lg:px-8 pt-28">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeader index="01" eyebrow="About Me" title={about.heading} />
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.08 * (i + 1)}>
              <p className="text-muted text-lg leading-relaxed mb-4 max-w-xl">{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <JsonCard />
        </Reveal>
      </div>
    </section>
  )
}
