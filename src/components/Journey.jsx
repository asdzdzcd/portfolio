import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { journey } from '../data/profile'
import { SectionHeader } from './ui'

export default function Journey() {
  const [active, setActive] = useState(0)
  const refs = useRef([])
  const list = useRef()
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 60%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i))
        })
      },
      { rootMargin: '-50% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const cur = journey[active]

  return (
    <section id="journey" className="mx-auto max-w-7xl px-6 lg:px-8 pt-32">
      <SectionHeader index="05" eyebrow="Timeline" title="Journey" />

      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
        {/* sticky big year */}
        <div className="lg:sticky lg:top-32 self-start">
          <p className="font-mono text-[11px] text-muted tracking-wider">CURRENT MILESTONE</p>
          <div className="relative h-[110px] sm:h-[150px] overflow-hidden mt-2">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={cur.year}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute font-display font-bold text-[96px] sm:text-[136px] leading-none tracking-[-0.05em] text-gradient"
              >
                {cur.year}
              </motion.p>
            </AnimatePresence>
          </div>
          <p className="mt-2 text-muted max-w-sm">From B.Tech Computer Science foundations to AWS Solutions Architect &amp; MCA.</p>
        </div>

        {/* timeline */}
        <div ref={list} className="relative pl-8">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line-strong" />
          <motion.div style={{ scaleY: progress }} className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-cyan to-violet" />
          <ol className="space-y-5">
            {journey.map((j, i) => {
              const on = i === active
              const past = i < active
              return (
                <li key={j.title} ref={(el) => (refs.current[i] = el)} data-i={i} className="relative">
                  <span
                    className={`absolute -left-8 top-6 w-[15px] h-[15px] rounded-full border-2 transition-all duration-300 ${
                      on ? 'bg-cyan border-cyan shadow-[0_0_16px_var(--cyan)] scale-110' : past ? 'bg-violet border-violet' : 'bg-bg border-line-strong'
                    }`}
                  />
                  <div className={`rounded-2xl p-5 border transition-all duration-500 ${on ? 'glass border-[color-mix(in_srgb,var(--cyan)_45%,transparent)]' : 'border-line'} ${!on && !past ? 'opacity-50' : ''}`}>
                    <p className="font-mono text-[11px] text-cyan-ink">{j.date}</p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold">{j.title}</h3>
                    <p className="text-xs text-muted mt-0.5">{j.org}</p>
                    <p className="mt-3 text-sm text-muted leading-relaxed">{j.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
