import { Suspense, lazy, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy, Download, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, Reveal } from './ui'

const ContactGlobe = lazy(() => import('../three/ContactGlobe.jsx'))

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="relative mt-32 pt-24 pb-28 overflow-hidden">
      <div className="absolute inset-0 opacity-70 [mask-image:radial-gradient(circle_at_center,black_30%,transparent_72%)]">
        <Suspense fallback={null}>
          <ContactGlobe />
        </Suspense>
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="eyebrow mb-4">// 06. Contact</p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.03]">
            Let&apos;s build your <span className="text-gradient">next backend.</span>
          </h2>
          <p className="mt-5 text-lg text-muted">Based in Pune, open to Backend, Cloud and Full-stack roles.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <motion.a
            href={`mailto:${profile.email}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="relative grid place-items-center w-44 h-44 rounded-full group"
            aria-label={`Email ${profile.email}`}
          >
            <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,var(--cyan),var(--violet),var(--cyan))] animate-spin-slow" />
            <span className="absolute inset-[3px] rounded-full bg-bg" />
            <span className="absolute inset-0 rounded-full shadow-[0_0_80px_-10px_var(--cyan)] opacity-70 group-hover:opacity-100 transition-opacity" />
            <span className="relative flex flex-col items-center gap-2 font-display text-xl font-semibold">
              <Mail size={22} className="text-cyan-ink" />
              Email me
            </span>
          </motion.a>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="font-mono text-sm">{profile.email}</span>
            <button onClick={copy} className="relative inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border border-[color-mix(in_srgb,var(--cyan)_45%,transparent)] text-cyan-ink hover:bg-[color-mix(in_srgb,var(--cyan)_10%,transparent)] transition-colors">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={String(copied)} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="inline-flex items-center gap-1.5">
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy email'}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <GithubIcon size={16} /> GitHub
            </a>
            <a href={profile.resume} download className="btn btn-ghost">
              <Download size={16} /> Download resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>
          <span className="text-ink font-medium">{profile.name}</span> · Built with React, Three.js &amp; AWS Amplify
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink" aria-label="GitHub">
            <GithubIcon size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink" aria-label="LinkedIn">
            <LinkedinIcon size={18} />
          </a>
          <span className="font-mono text-xs">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  )
}
