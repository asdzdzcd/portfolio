// JavaScript port of ClusterRadar's detection rule (backend/app/detection.py),
// for one company. Days are whole numbers so the demo needs no date maths.
//
// purchase: { id, insider, day, code, value, officer, director, planned }

export const DEFAULT_RULE = { minInsiders: 3, windowDays: 10, minValue: 10_000, excludePlanned: true }

// Why a filing does not count, or null when it does
export function exclusionReason(p, rule = DEFAULT_RULE) {
  if (p.code === 'S') return 'sale'
  if (p.code === 'A') return 'award'
  if (p.code !== 'P') return 'not a purchase'
  if (rule.excludePlanned && p.planned) return '10b5-1 plan'
  if (p.value < rule.minValue) return 'below minimum'
  return null
}

const distinct = (items) => new Set(items.map((p) => p.insider)).size
const sum = (items) => items.reduce((t, p) => t + p.value, 0)

// Python rounds halves to even; match it so both versions give the same score
function roundHalfEven(x) {
  const f = Math.floor(x)
  const diff = x - f
  if (diff !== 0.5) return Math.round(x)
  return f % 2 === 0 ? f : f + 1
}

export function scoreCluster(purchases, insiders, start, end) {
  const length = end - start + 1
  let score = 35
  score += Math.min(20, Math.max(0, insiders - 3) * 7 + (insiders >= 3 ? 8 : 0))
  score += Math.min(25, Math.log10(Math.max(1, sum(purchases) / 10_000)) * 8)
  score += roundHalfEven((1 - (length - 1) / 30) * 10)
  if (purchases.some((p) => p.officer)) score += 7
  if (purchases.some((p) => p.director)) score += 3
  return Math.max(0, Math.min(100, roundHalfEven(score)))
}

// Slide the window over the purchases. Overlapping windows are one buying
// episode, and each episode keeps only its strongest window.
export function detectClusters(purchases, rule = DEFAULT_RULE) {
  const eligible = purchases
    .filter((p) => !exclusionReason(p, rule))
    .sort((a, b) => a.day - b.day || (a.id < b.id ? -1 : 1))

  const candidates = []
  let left = 0
  eligible.forEach((p, right) => {
    while (p.day - eligible[left].day >= rule.windowDays) left += 1
    const items = eligible.slice(left, right + 1)
    const insiders = distinct(items)
    if (insiders >= rule.minInsiders) candidates.push({ start: items[0].day, end: p.day, insiders, value: sum(items), items })
  })

  const episodes = []
  candidates.forEach((c) => {
    const last = episodes.at(-1)
    if (last && c.start <= Math.max(...last.map((x) => x.end))) last.push(c)
    else episodes.push([c])
  })

  return episodes
    .map((episode) => {
      const best = [...episode].sort(
        (a, b) => b.insiders - a.insiders || a.end - a.start - (b.end - b.start) || b.value - a.value || a.end - b.end,
      )[0]
      return { ...best, score: scoreCluster(best.items, best.insiders, best.start, best.end) }
    })
    .sort((a, b) => b.end - a.end || b.score - a.score)
}
