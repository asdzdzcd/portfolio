import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { RotateCcw, Sparkles } from 'lucide-react'

// A small illustration of the roster conflict engine (made-up names, not the real app)
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const STAFF = ['A. Sharma', 'R. Verma', 'P. Nair', 'K. Iyer']
const MIN_COVER = 2
const INITIAL = [
  ['W', 'W', 'W', 'W', 'Off'],
  ['Off', 'W', 'W', 'W', 'W'],
  ['W', 'Off', 'Off', 'W', 'W'],
  ['W', 'W', 'Off', 'Off', 'W'],
]

function analyse(grid) {
  const gaps = []
  DAYS.forEach((_, d) => {
    const cover = grid.filter((row) => row[d] === 'W' || row[d] === 'Cover').length
    if (cover < MIN_COVER) {
      // rank eligible backups: off that day, fewest shifts this week first
      const backups = grid
        .map((row, s) => ({ s, load: row.filter((c) => c === 'W' || c === 'Cover').length, ok: row[d] === 'Off' }))
        .filter((b) => b.ok)
        .sort((a, b) => a.load - b.load)
      gaps.push({ d, cover, backups })
    }
  })
  return gaps
}

export default function RosterDemo() {
  const [grid, setGrid] = useState(INITIAL)
  const [log, setLog] = useState('Coverage OK. Click a W cell to give someone leave, e.g. Wednesday.')
  const gaps = useMemo(() => analyse(grid), [grid])
  const gapDays = new Set(gaps.map((g) => g.d))

  const toggle = (s, d) => {
    const cur = grid[s][d]
    const next = cur === 'W' ? 'Leave' : cur === 'Leave' ? 'W' : cur === 'Cover' ? 'Off' : cur
    if (next === cur) return setLog(`${STAFF[s]} is already off on ${DAYS[d]}. Leave applies to working shifts.`)
    const g = grid.map((r) => [...r])
    g[s][d] = next
    setGrid(g)
    const a = analyse(g)
    setLog(
      a.length
        ? `Gap on ${a.map((x) => DAYS[x.d]).join(', ')}: ${a[0].cover}/${MIN_COVER} staff. Best backup: ${a[0].backups[0] ? STAFF[a[0].backups[0].s] : 'none available'}.`
        : 'Coverage OK. All rest and leave rules satisfied.',
    )
  }

  const fix = () => {
    const g = grid.map((r) => [...r])
    const fixed = []
    analyse(g).forEach((gap) => {
      const b = gap.backups[0]
      if (b) {
        g[b.s][gap.d] = 'Cover'
        fixed.push(`${STAFF[b.s]} → ${DAYS[gap.d]}`)
      }
    })
    setGrid(g)
    setLog(fixed.length ? `Applied ranked backups: ${fixed.join(', ')}. Coverage restored.` : 'No eligible backups. Escalate to the coordinator.')
  }

  const cell = (v, isGap) =>
    v === 'W'
      ? 'bg-[color-mix(in_srgb,var(--cyan)_14%,transparent)] text-cyan-ink border-[color-mix(in_srgb,var(--cyan)_30%,transparent)]'
      : v === 'Leave'
        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/40'
        : v === 'Cover'
          ? 'bg-[color-mix(in_srgb,var(--violet)_18%,transparent)] text-violet-ink border-[color-mix(in_srgb,var(--violet)_45%,transparent)]'
          : `bg-surface-hi/40 text-muted border-line ${isGap ? 'border-dashed border-amber-500/50' : ''}`

  return (
    <div className="rounded-2xl border border-line bg-surface-solid p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="font-mono text-[11px] text-muted tracking-wider">LIVE SOLVER SANDBOX · BRAND #04</p>
        <div className="flex gap-2">
          <button onClick={fix} disabled={!gaps.length} className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-gradient-brand text-[#05070d] disabled:opacity-40 disabled:cursor-not-allowed">
            <Sparkles size={13} /> Apply backups
          </button>
          <button
            onClick={() => {
              setGrid(INITIAL)
              setLog('Reset. Coverage OK.')
            }}
            className="grid place-items-center w-8 h-8 rounded-lg border border-line text-muted hover:text-ink"
            aria-label="Reset roster"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-separate border-spacing-1.5 text-xs">
          <thead>
            <tr>
              <th className="text-left font-mono font-normal text-muted">Staff</th>
              {DAYS.map((d, i) => (
                <th key={d} className={`font-mono font-normal ${gapDays.has(i) ? 'text-amber-500' : 'text-muted'}`}>
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.map((row, s) => (
              <tr key={s}>
                <td className="pr-2 whitespace-nowrap font-medium">{STAFF[s]}</td>
                {row.map((v, d) => (
                  <td key={d}>
                    <motion.button
                      layout
                      whileTap={{ scale: 0.92 }}
                      onClick={() => toggle(s, d)}
                      className={`w-full h-9 rounded-lg border font-mono text-[11px] transition-colors ${cell(v, gapDays.has(d))}`}
                      aria-label={`${STAFF[s]} ${DAYS[d]}: ${v}`}
                    >
                      {v}
                    </motion.button>
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="font-mono text-[10px] text-muted">cover</td>
              {DAYS.map((_, d) => {
                const c = grid.filter((r) => r[d] === 'W' || r[d] === 'Cover').length
                return (
                  <td key={d} className={`text-center font-mono text-[11px] ${c < MIN_COVER ? 'text-amber-500 font-semibold' : 'text-muted'}`}>
                    {c}/{MIN_COVER}
                  </td>
                )
              })}
            </tr>
          </tbody>
        </table>
      </div>
      <p className={`mt-3 text-xs flex gap-2 items-start ${gaps.length ? 'text-amber-600 dark:text-amber-300' : 'text-emerald-600 dark:text-emerald-400'}`}>
        <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${gaps.length ? 'bg-amber-500' : 'bg-emerald-500'}`} />
        {log}
      </p>
      <p className="mt-2 text-[11px] text-muted">An illustration of the conflict engine with made-up names, not output from the real solver.</p>
    </div>
  )
}
