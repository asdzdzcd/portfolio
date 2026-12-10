// Tiny BM25 keyword search over resume lines. Runs fully in the browser:
// no language model writes the answers, so nothing is made up.

const STOP = new Set(
  'a an and are as at be by can could did do does for from has have he his him how i in is it its me my of on or so that the their them they this to was what when where which who why will with would you your any ever done there about used use using know knows'.split(
    ' ',
  ),
)

// Query-side expansions so natural questions still match resume wording
const SYNONYMS = {
  lambda: ['serverless'],
  serverless: ['lambda'],
  aws: ['amazon', 'cloud'],
  cloud: ['aws'],
  test: ['tests', 'testing', 'tested'],
  tests: ['test', 'testing', 'tested'],
  testing: ['tests', 'tested'],
  cicd: ['ci', 'cd', 'amplify', 'deployments', 'deployed'],
  ci: ['cicd', 'amplify', 'deployments'],
  deploy: ['deployed', 'deployments', 'amplify', 'hosted'],
  deployed: ['deployments', 'amplify', 'hosted'],
  api: ['apis', 'rest', 'restful'],
  apis: ['api', 'rest', 'restful'],
  rest: ['restful', 'apis'],
  backend: ['apis', 'fastapi', 'flask', 'node'],
  sql: ['mysql', 'postgresql', 'database', 'queries'],
  postgres: ['postgresql'],
  typescript: ['react'],
  infrastructure: ['sam', 'template'],

  database: ['sql', 'databases', 'mysql', 'postgresql'],
  databases: ['sql', 'database', 'mysql', 'postgresql'],
  certified: ['certification', 'certifications'],
  certification: ['certified'],
  certifications: ['certified'],
  auth: ['authentication', 'cognito'],
  authentication: ['cognito', 'auth'],
  security: ['iam', 'cognito', 'vpc'],
  python: ['flask', 'fastapi'],
  node: ['nodejs'],
  nodejs: ['node'],
  frontend: ['react', 'responsive'],
  react: ['frontend', 'vite'],
  team: ['agile', 'teams', 'coordination'],
  teamwork: ['agile', 'team'],
  leadership: ['coordination', 'team'],
  internship: ['intern'],
  experience: ['intern', 'internship'],
  chatbot: ['lex'],
  ai: ['lex', 'chatbot'],
  degree: ['mca', 'tech', 'education'],
  education: ['mca', 'tech', 'university'],
}

export function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/ci\/cd/g, 'cicd')
    .replace(/node\.js/g, 'nodejs')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter((t) => t && !STOP.has(t))
}

export function createIndex(docs) {
  const tokenized = docs.map((d) => tokenize(`${d.source} ${d.text}`))
  const df = new Map()
  tokenized.forEach((toks) => new Set(toks).forEach((t) => df.set(t, (df.get(t) || 0) + 1)))
  const avgLen = tokenized.reduce((s, t) => s + t.length, 0) / tokenized.length
  return { docs, tokenized, df, avgLen, N: docs.length }
}

export function search(index, query, k = 3) {
  const base = tokenize(query)
  if (!base.length) return { terms: [], results: [] }
  const weights = new Map()
  base.forEach((t) => {
    weights.set(t, 1)
    ;(SYNONYMS[t] || []).forEach((s) => weights.set(s, Math.max(weights.get(s) || 0, 0.5)))
  })
  const k1 = 1.4
  const b = 0.75
  const results = index.tokenized
    .map((toks, i) => {
      let score = 0
      weights.forEach((w, term) => {
        const tf = toks.filter((t) => t === term).length
        if (!tf) return
        const n = index.df.get(term) || 0
        const idf = Math.log(1 + (index.N - n + 0.5) / (n + 0.5))
        score += w * idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * toks.length) / index.avgLen)))
      })
      return { ...index.docs[i], score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
  return { terms: [...weights.keys()], results }
}

// Split text into [{text, hit}] parts for highlighting matched terms
export function highlight(text, terms) {
  if (!terms.length) return [{ text, hit: false }]
  const escaped = terms.filter((t) => t.length > 1).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  if (!escaped.length) return [{ text, hit: false }]
  const re = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi')
  const parts = []
  let last = 0
  text.replace(re, (m, _g, offset) => {
    if (offset > last) parts.push({ text: text.slice(last, offset), hit: false })
    parts.push({ text: m, hit: true })
    last = offset + m.length
    return m
  })
  if (last < text.length) parts.push({ text: text.slice(last), hit: false })
  return parts
}
