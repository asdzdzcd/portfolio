import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Cpu, LayoutGrid, ShieldCheck, Video, Workflow } from 'lucide-react'
import { projects } from '../data/profile'
import { GithubIcon, Reveal, spotlightHandlers } from '../components/ui'
import RosterDemo from '../components/demos/RosterDemo'
import { Footer } from '../components/Contact'
import { ScrollProgress } from './Home'

const project = projects.find((p) => p.id === 'smart-roster')
const next = projects.find((p) => p.id === 'clusterradar')

const stats = [
  { n: '30', label: 'Employees scheduled', text: 'Sample team of 26 agents and 4 pod leads, with rest days, leave and work-day limits enforced.' },
  { n: '20', label: 'Brands covered', text: 'Some run on one dedicated person, others share a team. The same rule handles both.' },
  { n: '31', label: 'Automated tests', text: 'Solver rules, leave edge cases, backup ranking and the full leave-to-fix flow.' },
]

const story = [
  {
    k: '01 / The problem',
    h: 'One leave request can break a month',
    p: 'A support team covers customer support, abandoned carts, failed deliveries and retention for 20 online brands, each with its own working days. When the only trained person takes leave, someone has to spot the gap and find a backup who is free and within the rest rules.',
  },
  {
    k: '02 / The solution',
    h: 'Solver proposes, validator verifies',
    p: 'Google OR-Tools generates the month. A separate rules engine, with no solver code in it, checks every roster and manual edit. Each gap gets a plain reason and a ranked list of backups, and the manager makes the final call.',
  },
  {
    k: '03 / Reliability',
    h: '31 automated tests',
    p: 'The same input always produces the same roster. Tests cover the scheduling rules, leave handling and backup ranking, and publishing is blocked while any coverage gap remains.',
  },
]

const pipeline = [
  { icon: LayoutGrid, t: 'React frontend', d: 'TypeScript roster grid, leave dialog and conflict drawer.' },
  { icon: Workflow, t: 'FastAPI layer', d: 'Validated REST endpoints between UI and engine.' },
  { icon: Cpu, t: 'OR-Tools solver', d: 'Constraint model for rest, leave and brand rules.' },
  { icon: ShieldCheck, t: 'Validator', d: 'Finds gaps, then ranks backups with pass or fail reasons.' },
]

export default function SmartRosterCaseStudy() {
  return (
    <div className="dot-grid min-h-screen">
      <ScrollProgress />
      <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
        <nav className="mx-auto max-w-7xl glass rounded-2xl h-16 px-4 flex items-center justify-between">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
            <ArrowLeft size={16} /> Back to portfolio
          </Link>
          <span className="hidden sm:block font-mono text-xs text-muted">case-study / smart-roster</span>
          <a href={project.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border text-sm font-semibold text-cyan-ink border-[color-mix(in_srgb,var(--cyan)_45%,transparent)]">
            <GithubIcon size={16} /> View source
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-6 lg:px-8 pt-40">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="max-w-4xl">
          <p className="eyebrow">// CASE STUDY · WORKFORCE OPTIMISATION</p>
          <h1 className="mt-5 font-display text-5xl sm:text-7xl font-bold tracking-[-0.04em] leading-[0.98]">
            Smart Roster <span className="text-gradient">Management System</span>
          </h1>
          <p className="mt-6 text-lg text-muted max-w-2xl leading-relaxed">
            A roster tool for support teams that serve online brands. It plans a month for 30 employees across 20 brands, then helps the manager fix every coverage gap that leave creates.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="mono-tag">
                {t}
              </span>
            ))}
          </div>
          <a href={project.video} target="_blank" rel="noreferrer" className="btn btn-primary mt-8">
            <Video size={16} /> Watch the demo video
          </a>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="glass spotlight rounded-2xl p-6 h-full" {...spotlightHandlers()}>
                <p className="font-display text-6xl font-bold text-gradient tracking-tight">{s.n}</p>
                <p className="mt-3 font-semibold">{s.label}</p>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-4">
          {story.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.08}>
              <div className="rounded-2xl border border-line p-6 h-full">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-ink">{s.k}</p>
                <h2 className="mt-3 font-display text-2xl font-semibold">{s.h}</h2>
                <p className="mt-3 text-muted leading-relaxed">{s.p}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">// SYSTEM ARCHITECTURE</p>
                <h2 className="mt-2 font-display text-3xl font-bold">Request-to-solver pipeline</h2>
              </div>
              <span className="mono-tag">REST + constraint solver</span>
            </div>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
              {pipeline.map((p, i) => (
                <motion.div
                  key={p.t}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="relative rounded-2xl border border-line bg-surface-solid p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid place-items-center w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--cyan)_12%,transparent)] text-cyan-ink">
                      <p.icon size={18} />
                    </span>
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </div>
                  <p className="mt-4 font-semibold">{p.t}</p>
                  <p className="mt-1 text-sm text-muted">{p.d}</p>
                  {i < pipeline.length - 1 && (
                    <span className="hidden lg:block absolute top-1/2 -right-4 w-4 h-px bg-gradient-brand">
                      <motion.span className="absolute -top-[3px] w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_8px_var(--cyan)]" animate={{ x: [0, 14] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }} />
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-24 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 items-center [&>*]:min-w-0">
          <Reveal>
            <p className="eyebrow">// TRY THE CONFLICT ENGINE</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight">Give someone leave and watch it re-plan.</h2>
            <p className="mt-4 text-muted leading-relaxed">
              Click any working shift to mark it as leave. The engine checks daily coverage, highlights the gap, and ranks backups who are off that day by how many shifts they already have.
              Hit <b className="text-ink">Apply backups</b> to fill the gap.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <RosterDemo />
          </Reveal>
        </div>

        <Reveal className="mt-24 mb-24">
          <Link to="/#projects" className="group block glass rounded-3xl p-8 hover:border-line-strong transition-colors">
            <p className="font-mono text-[11px] tracking-wider text-muted">NEXT PROJECT</p>
            <div className="mt-3 flex items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-3xl font-bold">{next.name}</h3>
                <p className="mt-2 text-muted">{next.oneLine}</p>
              </div>
              <span className="grid place-items-center w-14 h-14 rounded-full bg-gradient-brand text-[#05070d] group-hover:translate-x-1 transition-transform shrink-0">
                <ArrowRight />
              </span>
            </div>
          </Link>
        </Reveal>
      </main>
      <Footer />
    </div>
  )
}
