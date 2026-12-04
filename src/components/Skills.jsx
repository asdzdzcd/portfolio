import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { proofItems, skillGroups } from '../data/profile'
import { Reveal, SectionHeader } from './ui'

export default function Skills() {
  const [skill, setSkill] = useState('AWS Lambda')
  const used = (item) => item.skills.includes(skill)
  const sorted = [...proofItems].sort((a, b) => Number(used(b)) - Number(used(a)))
  const count = proofItems.filter(used).length

  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 lg:px-8 pt-32">
      <SectionHeader index="04" eyebrow="Verified Capabilities" title="Skills, with proof." sub="Select a skill to see where I used it." />

      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 items-start">
        <Reveal className="glass rounded-2xl p-6 space-y-7">
          {skillGroups.map((g) => (
            <div key={g.group}>
              <p className="font-mono text-[11px] text-muted mb-3">{g.group}</p>
              <div className="flex flex-wrap gap-2">
                {g.skills.map((s) => {
                  const on = s === skill
                  return (
                    <button
                      key={s}
                      onClick={() => setSkill(s)}
                      className={`relative isolate px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors ${
                        on ? 'text-[#05070d] border-transparent' : 'border-line text-ink/85 hover:border-[color-mix(in_srgb,var(--cyan)_45%,transparent)]'
                      }`}
                      aria-pressed={on}
                    >
                      {on && <motion.span layoutId="skill-pill" className="absolute inset-0 -z-10 rounded-xl bg-cyan shadow-[0_0_24px_-4px_var(--cyan)]" transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }} />}
                      {s}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </Reveal>

        <div>
          <p className="font-mono text-xs text-muted mb-3">
            <span className="text-cyan-ink">{skill}</span> · used in {count} {count === 1 ? 'place' : 'places'}
          </p>
          <motion.ul layout className="space-y-3">
            <AnimatePresence initial={false}>
              {sorted.map((item) => {
                const on = used(item)
                return (
                  <motion.li
                    layout
                    key={item.id}
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                    className={`rounded-2xl p-4 border transition-all duration-300 ${
                      on
                        ? 'glass border-[color-mix(in_srgb,var(--cyan)_55%,transparent)] shadow-[0_0_40px_-18px_var(--cyan)]'
                        : 'border-line opacity-45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-display font-semibold">{item.title}</p>
                        <p className="text-xs text-muted mt-0.5">{item.sub}</p>
                      </div>
                      {on && <span className="font-mono text-[10px] px-2 py-1 rounded-md bg-[color-mix(in_srgb,var(--cyan)_12%,transparent)] text-cyan-ink whitespace-nowrap">uses {skill}</span>}
                    </div>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
