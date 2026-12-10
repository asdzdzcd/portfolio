import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowRight, ExternalLink, Play, Video } from 'lucide-react'
import { projects } from '../data/profile'
import { GithubIcon, Reveal, SectionHeader } from './ui'
import ClusterDemo from './demos/ClusterDemo'
import RosterDemo from './demos/RosterDemo'
import { BookitDemo, ChatbotDemo, FleetDemo, ShopDemo } from './demos/OtherDemos'

const DEMOS = {
  clusterradar: ClusterDemo,
  'smart-roster': RosterDemo,
  'ai-chatbot': ChatbotDemo,
  bookit: BookitDemo,
  ecommerce: ShopDemo,
  fleetflow: FleetDemo,
}

// Card that tilts in 3D toward the pointer
function TiltCard({ children, active, onClick }) {
  const ref = useRef()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 200, damping: 18 })
  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
        ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
        ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
      onMouseLeave={() => {
        mx.set(0.5)
        my.set(0.5)
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      className={`spotlight relative text-left rounded-2xl p-5 h-full flex flex-col transition-[border-color,box-shadow] duration-300 glass ${
        active ? 'gradient-border shadow-[0_20px_60px_-20px_var(--cyan)]' : 'hover:border-line-strong'
      }`}
      aria-pressed={active}
    >
      {children}
    </motion.button>
  )
}

export default function Projects() {
  const [activeId, setActiveId] = useState(projects[0].id)
  const panel = useRef()
  const active = projects.find((p) => p.id === activeId)
  const Demo = DEMOS[activeId]

  const invoke = (id) => {
    setActiveId(id)
    if (window.innerWidth < 1024) setTimeout(() => panel.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 lg:px-8 pt-32">
      <SectionHeader index="03" eyebrow="Project Functions" title="Systems I've built." sub="Invoke one to try a small demo." />

      <div className="-mx-6 px-6 flex lg:grid lg:grid-cols-3 xl:grid-cols-6 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-3 lg:pb-0 [scrollbar-width:none] [perspective:1000px]">
        {projects.map((p, i) => {
          const on = p.id === activeId
          return (
            <Reveal key={p.id} delay={i * 0.06} className="h-full shrink-0 w-[220px] lg:w-auto snap-start">
              <TiltCard active={on} onClick={() => invoke(p.id)}>
                <div className="flex items-center justify-between">
                  <span className={`w-2 h-2 rounded-full ${on ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-muted/50'}`} />
                  <span className="font-mono text-[10px] text-muted">{p.fn}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold leading-tight">{p.short}</h3>
                <p className="mt-2 text-sm text-muted leading-snug flex-1">{p.oneLine}</p>
                <span
                  className={`mt-5 inline-flex items-center justify-center gap-2 h-9 rounded-lg text-xs font-semibold border transition-colors ${
                    on ? 'bg-[color-mix(in_srgb,var(--cyan)_14%,transparent)] text-cyan-ink border-[color-mix(in_srgb,var(--cyan)_40%,transparent)]' : 'border-line text-muted'
                  }`}
                >
                  {on ? 'Running' : 'Invoke'} <Play size={11} className={on ? 'fill-current' : ''} />
                </span>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>

      <div ref={panel} className="scroll-mt-28">
        <Reveal className="mt-6">
          <div className="glass rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--violet)_30%,transparent),transparent_65%)] opacity-[var(--glow)]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 items-start [&>*]:min-w-0"
              >
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-cyan-ink">
                    ACTIVE INVOCATION · {active.fn} · <span className="text-muted">{active.kind}</span>
                  </p>
                  <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-tight">{active.name}</h3>
                  <p className="mt-4 text-muted leading-relaxed">{active.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {active.tags.map((t) => (
                      <span key={t} className="mono-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {active.live && (
                      <a href={active.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                        <ExternalLink size={16} /> Live site
                      </a>
                    )}
                    {active.code && (
                      <a href={active.code} target="_blank" rel="noreferrer" className="btn btn-ghost">
                        <GithubIcon size={16} /> View code
                      </a>
                    )}
                    {active.video && (
                      <a href={active.video} target="_blank" rel="noreferrer" className="btn btn-ghost">
                        <Video size={16} /> Watch demo
                      </a>
                    )}
                    {active.caseStudy && (
                      <Link to={active.caseStudy} className="btn btn-primary">
                        Case study <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </div>
                <Demo />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
