import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { BellRing, Minus, Plus, RotateCcw } from 'lucide-react'
import { DEFAULT_RULE, detectClusters, exclusionReason } from '../../lib/clusters'

// Runs ClusterRadar's real detection rule (ported in src/lib/clusters.js) on
// made-up filings for one fictional company.
const FIRST_DAY = 9
const LAST_DAY = 24
const SPAN = LAST_DAY - FIRST_DAY + 1

const FILINGS = [
  { id: 't1', insider: 'CEO', day: 10, code: 'P', value: 180_000, officer: true },
  { id: 't2', insider: 'VP Sales', day: 12, code: 'S', value: 75_000, officer: true },
  { id: 't3', insider: 'CFO', day: 13, code: 'P', value: 95_000, officer: true },
  { id: 't4', insider: 'Director C', day: 14, code: 'A', value: 50_000, director: true },
  { id: 't5', insider: 'Director A', day: 17, code: 'P', value: 60_000, director: true },
  { id: 't6', insider: 'Director B', day: 19, code: 'P', value: 42_000, director: true, planned: true },
  { id: 't7', insider: 'Director C', day: 24, code: 'P', value: 30_000, director: true },
]
const ROWS = ['CEO', 'CFO', 'Director A', 'Director B', 'Director C', 'VP Sales']
const CODES = { P: 'bought', S: 'sold', A: 'was awarded' }

const money = (v) => `$${Math.round(v / 1000)}k`
const left = (day) => `${((day - FIRST_DAY) / SPAN) * 100}%`

function Stepper({ label, value, min, max, onChange }) {
  const btn = 'grid place-items-center w-9 h-9 rounded-lg border border-line text-ink hover:border-line-strong disabled:opacity-35 disabled:cursor-not-allowed'
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-line px-3 py-2">
      <span className="text-xs text-muted">{label}</span>
      <div className="flex items-center gap-1.5">
        <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Decrease ${label}`}>
          <Minus size={13} />
        </button>
        <output className="w-6 text-center font-mono text-sm tabular-nums">{value}</output>
        <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`Increase ${label}`}>
          <Plus size={13} />
        </button>
      </div>
    </div>
  )
}

export default function ClusterDemo() {
  const [rule, setRule] = useState(DEFAULT_RULE)
  const set = (patch) => setRule((r) => ({ ...r, ...patch }))
  const cluster = useMemo(() => detectClusters(FILINGS, rule)[0], [rule])
  const inCluster = new Set(cluster?.items.map((p) => p.id))

  return (
    <div className="rounded-2xl border border-line bg-surface-solid p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="font-mono text-[11px] text-muted tracking-wider">FORM 4 FILINGS · DEMOA · NOVEMBER</p>
        <button
          type="button"
          onClick={() => setRule(DEFAULT_RULE)}
          className="grid place-items-center w-9 h-9 rounded-lg border border-line text-muted hover:text-ink"
          aria-label="Reset detection rule"
        >
          <RotateCcw size={13} />
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-2">
        <Stepper label="Min insiders" value={rule.minInsiders} min={2} max={5} onChange={(v) => set({ minInsiders: v })} />
        <Stepper label="Window (days)" value={rule.windowDays} min={3} max={15} onChange={(v) => set({ windowDays: v })} />
      </div>
      <label className="mt-2 flex items-center gap-2.5 min-h-9 text-xs text-muted cursor-pointer">
        <input type="checkbox" checked={rule.excludePlanned} onChange={(e) => set({ excludePlanned: e.target.checked })} className="w-4 h-4 accent-[var(--cyan)]" />
        Ignore pre-planned (10b5-1) trades
      </label>

      <div className="mt-3 grid grid-cols-[72px_1fr] gap-x-2">
        <div>
          {ROWS.map((r) => (
            <p key={r} className="h-8 flex items-center text-xs whitespace-nowrap">
              {r}
            </p>
          ))}
        </div>
        <div className="relative">
          {cluster && (
            <motion.div
              className="absolute inset-y-0 rounded-lg border border-[color-mix(in_srgb,var(--cyan)_50%,transparent)] bg-[color-mix(in_srgb,var(--cyan)_10%,transparent)]"
              initial={false}
              animate={{ left: left(cluster.start), width: `${((cluster.end - cluster.start + 1) / SPAN) * 100}%` }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          )}
          {ROWS.map((r) => (
            <div key={r} className="relative h-8">
              <span className="absolute inset-x-0 top-1/2 h-px bg-line" />
              {FILINGS.filter((f) => f.insider === r).map((f) => {
                const why = exclusionReason(f, rule)
                const on = inCluster.has(f.id)
                const label = `${f.insider} ${CODES[f.code]} ${money(f.value)} on Nov ${f.day}${why ? `, ignored: ${why}` : ''}`
                return (
                  <span key={f.id} className="absolute top-1/2 -translate-y-1/2 flex justify-center" style={{ left: left(f.day), width: `${100 / SPAN}%` }}>
                    <span
                      role="img"
                      aria-label={label}
                      title={label}
                      className={`grid place-items-center shrink-0 w-6 h-6 rounded-full border font-mono text-[11px] font-semibold transition-colors ${
                        on
                          ? 'bg-cyan text-[#05070d] border-transparent'
                          : why
                            ? 'bg-surface-solid text-muted border-dashed border-muted'
                            : 'bg-surface-solid text-cyan-ink border-[color-mix(in_srgb,var(--cyan)_55%,transparent)]'
                      }`}
                    >
                      {f.code}
                    </span>
                  </span>
                )
              })}
            </div>
          ))}
        </div>
        <span />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-muted">
          <span>Nov {FIRST_DAY}</span>
          <span>Nov {LAST_DAY}</span>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-muted">P purchase · S sale · A award. Dashed filings don’t count.</p>

      <div className="mt-3 rounded-xl border border-line p-3 min-h-[84px] flex items-center gap-4" aria-live="polite">
        {cluster ? (
          <>
            <div className="text-center shrink-0 w-14">
              <p className="font-display text-3xl font-bold text-cyan-ink tabular-nums leading-none">{cluster.score}</p>
              <p className="mt-1 text-[11px] text-muted">score</p>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold flex items-center gap-2">
                <BellRing size={14} className="text-cyan-ink shrink-0" /> Cluster found, alert queued
              </p>
              <p className="mt-1 text-xs text-muted">
                {cluster.insiders} insiders bought {money(cluster.value)} between Nov {cluster.start} and {cluster.end}.
              </p>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted">
            No cluster. Fewer than {rule.minInsiders} insiders bought within any {rule.windowDays}-day window.
          </p>
        )}
      </div>
      <p className="mt-3 text-[11px] text-muted">The project’s real detection rule, run on made-up filings. Not investment advice.</p>
    </div>
  )
}
