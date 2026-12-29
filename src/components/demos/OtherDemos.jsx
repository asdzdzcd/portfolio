import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Car, ChevronRight, RotateCcw } from 'lucide-react'

// Small, honest illustrations of each project's flow. Not the real apps.

function Shell({ label, children, onReset, note = 'An illustration of the flow, not the live app.' }) {
  return (
    <div className="rounded-2xl border border-line bg-surface-solid p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="font-mono text-[11px] text-muted tracking-wider">{label}</p>
        {onReset && (
          <button onClick={onReset} className="grid place-items-center w-8 h-8 rounded-lg border border-line text-muted hover:text-ink" aria-label="Reset demo">
            <RotateCcw size={13} />
          </button>
        )}
      </div>
      {children}
      <p className="mt-3 text-[11px] text-muted">{note}</p>
    </div>
  )
}

function LogLine({ children, tone = 'muted' }) {
  const c = { muted: 'text-muted', ok: 'text-emerald-600 dark:text-emerald-400', cyan: 'text-cyan-ink', violet: 'text-violet-ink' }[tone]
  return (
    <motion.p initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className={`font-mono text-[11px] leading-5 ${c}`}>
      {children}
    </motion.p>
  )
}

/* ── AWS Lex + Lambda chatbot ─────────────────────────── */
const SCRIPT = [
  { from: 'user', text: 'I want to book an appointment' },
  { from: 'bot', text: 'Sure. Which department do you need?', log: ['Lex → intent: BookAppointment (0.97)', 'slot dept = ?'] },
  { from: 'user', text: 'Cardiology' },
  { from: 'bot', text: 'Which date works for you?', log: ['slot dept = "Cardiology" ✓', 'slot date = ?'] },
  { from: 'user', text: 'Next Monday, morning' },
  { from: 'bot', text: 'Booked: Cardiology, Monday 10:30 AM. Confirmation sent.', log: ['Lambda fulfillment → checkAvailability()', 'Lambda → createBooking() 200 OK', 'Cognito user verified · session closed'] },
]

export function ChatbotDemo() {
  const [n, setN] = useState(1)
  const box = useRef()
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' })
  }, [n])
  const msgs = SCRIPT.slice(0, n)
  const logs = msgs.flatMap((m) => m.log || [])
  const done = n >= SCRIPT.length
  return (
    <Shell label="LEX CONSOLE · HealthcareBot" onReset={() => setN(1)}>
      <div className="grid sm:grid-cols-[1.2fr_1fr] gap-3">
        <div ref={box} className="h-56 overflow-y-auto space-y-2 pr-1">
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.from === 'user' ? 'justify-end' : ''}`}>
              <span
                className={`max-w-[85%] text-xs px-3 py-2 rounded-2xl ${
                  m.from === 'user' ? 'bg-gradient-brand text-[#05070d] rounded-br-sm' : 'bg-surface-hi rounded-bl-sm'
                }`}
              >
                {m.text}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="rounded-xl border border-line p-3 h-56 overflow-y-auto">
          <p className="font-mono text-[10px] text-muted mb-2">CloudWatch · /aws/lambda/fulfill</p>
          {logs.length ? logs.map((l, i) => <LogLine key={i} tone={l.includes('200') || l.includes('✓') ? 'ok' : 'cyan'}>{l}</LogLine>) : <LogLine>waiting for intent…</LogLine>}
        </div>
      </div>
      <button
        onClick={() => setN((v) => Math.min(SCRIPT.length, v + 2))}
        disabled={done}
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-gradient-brand text-[#05070d] disabled:opacity-40"
      >
        {done ? 'Booking complete' : 'Send next message'} <ChevronRight size={14} />
      </button>
    </Shell>
  )
}

/* ── Flask shop: checkout → payment → order admin ─────── */
const PRODUCTS = [
  { id: 1, category: 'mens', name: 'Oxford Shirt', price: 1299 },
  { id: 2, category: 'mens', name: 'Denim Jacket', price: 2499 },
  { id: 3, category: 'womens', name: 'Linen Dress', price: 1899 },
]
const STATUSES = ['Pending', 'Picked', 'Packed', 'Shipped']
const SHOP_START = [{ t: 'GET /landing → 200', tone: 'ok' }]

export function ShopDemo() {
  const [item, setItem] = useState(null)
  const [orders, setOrders] = useState([])
  const [log, setLog] = useState(SHOP_START)
  const push = (...lines) => setLog((l) => [...l, ...lines].slice(-7))

  const open = (p) => {
    setItem(p)
    push({ t: `GET /checkout?category=${p.category}&id=${p.id} → 200`, tone: 'cyan' })
  }
  const place = () => {
    const id = 101 + orders.length
    setOrders((o) => [{ id, name: item.name, status: 0 }, ...o].slice(0, 3))
    push({ t: 'POST /checkout', tone: 'cyan' }, { t: 'SQL Server: INSERT INTO Orders', tone: 'violet' }, { t: `302 → /payment?order_id=${id}`, tone: 'ok' })
    setItem(null)
  }
  const advance = (o) => {
    setOrders((all) => all.map((x) => (x.id === o.id ? { ...x, status: x.status + 1 } : x)))
    push({ t: 'POST /admin/update_status', tone: 'cyan' }, { t: `SQL Server: UPDATE Orders #${o.id}`, tone: 'violet' })
  }
  const small = 'text-xs font-semibold px-3 h-9 rounded-lg'

  return (
    <Shell
      label="PRODUCTIFY · Flask + SQL Server"
      onReset={() => {
        setItem(null)
        setOrders([])
        setLog(SHOP_START)
      }}
    >
      <div className="grid sm:grid-cols-[1.2fr_1fr] gap-3">
        <div className="space-y-2">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-xl border border-line">
              <span className="text-sm flex-1">{p.name}</span>
              <span className="font-mono text-xs text-muted">₹{p.price}</span>
              <button onClick={() => open(p)} aria-pressed={item?.id === p.id} className={`${small} border border-line hover:border-line-strong`}>
                Buy
              </button>
            </div>
          ))}
          <button onClick={place} disabled={!item} className={`${small} w-full bg-gradient-brand text-[#05070d] disabled:opacity-40`}>
            {item ? `Place order for ${item.name}` : 'Choose a product'}
          </button>
        </div>
        <div className="rounded-xl border border-line p-3 min-h-48 overflow-hidden">
          <p className="font-mono text-[11px] text-muted mb-2">request log</p>
          {log.map((l, i) => (
            <LogLine key={i + l.t} tone={l.tone}>
              {l.t}
            </LogLine>
          ))}
        </div>
      </div>
      {orders.length > 0 && (
        <div className="mt-3 rounded-xl border border-line p-3">
          <p className="font-mono text-[11px] text-muted mb-2">/admin/orders</p>
          {orders.map((o) => (
            <div key={o.id} className="flex items-center gap-3 min-h-10 text-xs">
              <span className="font-mono text-muted">#{o.id}</span>
              <span className="flex-1">{o.name}</span>
              <span className={o.status === 3 ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted'}>{STATUSES[o.status]}</span>
              {o.status < 3 && (
                <button onClick={() => advance(o)} className={`${small} border border-line hover:border-line-strong`}>
                  Mark {STATUSES[o.status + 1].toLowerCase()}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </Shell>
  )
}

/* ── Vehicle rental fleet board ───────────────────────── */
const FLEET = [
  { id: 'MH12-AB-1024', type: 'Hatchback' },
  { id: 'MH12-CD-2231', type: 'Sedan' },
  { id: 'MH14-EF-7781', type: 'SUV' },
  { id: 'MH12-GH-4410', type: 'Scooter' },
  { id: 'MH12-JK-9902', type: 'Sedan' },
  { id: 'MH14-LM-3307', type: 'SUV' },
]
export function FleetDemo() {
  const [booked, setBooked] = useState(() => new Set([1, 4]))
  const [feed, setFeed] = useState(['fleet synced · 6 vehicles'])
  const ref = useRef(booked)
  ref.current = booked
  const push = (msg) => setFeed((f) => [...f.slice(-4), msg])
  useEffect(() => {
    // simulate real-time returns
    const id = setInterval(() => {
      const b = ref.current
      if (b.size < 2) return
      const arr = [...b]
      const r = arr[Math.floor(Math.random() * arr.length)]
      const nb = new Set(b)
      nb.delete(r)
      setBooked(nb)
      push(`${FLEET[r].id} returned · available`)
    }, 5000)
    return () => clearInterval(id)
  }, [])
  const toggle = (i) => {
    const nb = new Set(ref.current)
    if (nb.has(i)) {
      nb.delete(i)
      push(`${FLEET[i].id} booking cancelled`)
    } else {
      nb.add(i)
      push(`${FLEET[i].id} booked · 2 days`)
    }
    setBooked(nb)
  }
  return (
    <Shell label="FLEETFLOW · planned fleet board" note="A preview of the planned booking flow. The app is still being built.">
      <div className="flex gap-3 mb-3 text-xs font-mono">
        <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">{FLEET.length - booked.size} available</span>
        <span className="px-2 py-1 rounded-md bg-[color-mix(in_srgb,var(--violet)_14%,transparent)] text-violet-ink">{booked.size} booked</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {FLEET.map((v, i) => {
          const b = booked.has(i)
          return (
            <motion.button layout key={v.id} onClick={() => toggle(i)} className={`p-3 rounded-xl border text-left transition-colors ${b ? 'border-[color-mix(in_srgb,var(--violet)_45%,transparent)] bg-[color-mix(in_srgb,var(--violet)_8%,transparent)]' : 'border-line hover:border-[color-mix(in_srgb,var(--cyan)_50%,transparent)]'}`}>
              <Car size={16} className={b ? 'text-violet-ink' : 'text-cyan-ink'} />
              <p className="mt-2 font-mono text-[10px] text-muted">{v.id}</p>
              <p className="text-xs font-medium flex items-center justify-between">
                {v.type}
                <span className={`text-[10px] ${b ? 'text-violet-ink' : 'text-emerald-600 dark:text-emerald-400'}`}>{b ? 'Booked' : 'Free'}</span>
              </p>
            </motion.button>
          )
        })}
      </div>
      <div className="mt-3 rounded-xl border border-line p-2.5 h-20 overflow-hidden">
        {feed.map((f, i) => <LogLine key={i + f} tone={f.includes('returned') ? 'ok' : 'cyan'}>› {f}</LogLine>)}
      </div>
    </Shell>
  )
}
