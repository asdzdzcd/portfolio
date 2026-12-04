import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, Clock, Download, Terminal } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './ui'

const HeroScene = lazy(() => import('../three/HeroScene.jsx'))

function useLocalTime(tz) {
  const fmt = () => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: tz }).format(new Date()).toLowerCase()
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="relative inline-flex items-center gap-3 align-middle rounded-2xl border border-[color-mix(in_srgb,var(--cyan)_45%,transparent)] bg-[color-mix(in_srgb,var(--cyan)_8%,var(--surface))] px-4 py-1.5 shadow-[0_0_40px_-12px_var(--cyan)] overflow-hidden whitespace-nowrap max-w-full">
      <span className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_12px_var(--cyan)]" />
      <span className="relative inline-grid">
        {/* invisible longest role keeps the width stable */}
        <span className="invisible col-start-1 row-start-1">AWS Solutions Architect</span>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={i}
            className="col-start-1 row-start-1 text-cyan-ink"
            initial={{ y: '100%', opacity: 0, rotateX: -60 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: '-100%', opacity: 0, rotateX: 60 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.roles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  )
}

const fade = (d) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.16, 1, 0.3, 1] },
})

export default function Hero() {
  const time = useLocalTime(profile.timezone)
  const { scrollY } = useScroll()
  const photoY = useTransform(scrollY, [0, 600], [0, typeof window !== 'undefined' && window.innerWidth >= 1024 ? 80 : 0])
  const fadeOut = useTransform(scrollY, [0, 500], [1, 0.2])

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-16">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] w-[900px] h-[900px] rounded-full opacity-[var(--glow)] blur-3xl bg-[radial-gradient(circle,color-mix(in_srgb,var(--violet)_35%,transparent),transparent_60%)]" />
      <div className="pointer-events-none absolute top-1/3 right-[15%] w-[600px] h-[600px] rounded-full opacity-[var(--glow)] blur-3xl bg-[radial-gradient(circle,color-mix(in_srgb,var(--cyan)_28%,transparent),transparent_60%)]" />

      <motion.div style={{ opacity: fadeOut }} className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center pointer-events-none">
        <div className="pointer-events-auto">
          <motion.p {...fade(0.05)} className="inline-flex items-center gap-2 eyebrow px-3 py-1.5 rounded-full border border-line bg-surface backdrop-blur">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan" /> // Backend &amp; Cloud Developer
          </motion.p>

          <motion.h1 {...fade(0.12)} className="mt-6 font-display font-bold tracking-[-0.035em] leading-[1.02] text-5xl sm:text-6xl xl:text-7xl">
            Hi, I&apos;m {profile.firstName}.
          </motion.h1>
          <motion.div {...fade(0.2)} className="mt-4 font-display font-bold tracking-[-0.03em] text-[22px] min-[400px]:text-2xl sm:text-4xl xl:text-5xl flex flex-wrap items-center gap-x-4 gap-y-3 [perspective:600px]">
            <span>Your next</span>
            <RotatingRole />
          </motion.div>

          <motion.p {...fade(0.28)} className="mt-7 max-w-xl text-lg text-muted leading-relaxed">
            {profile.tagline}
          </motion.p>

          <motion.div {...fade(0.36)} className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">
              Hire me <ArrowRight size={16} />
            </a>
            <a href="#ask" className="btn btn-ghost">
              <Terminal size={16} className="text-cyan-ink" /> Query my resume
            </a>
            <a href="#projects" className="btn btn-ghost">
              See my work
            </a>
            <a href={profile.resume} download className="btn btn-ghost">
              <Download size={16} /> Resume
            </a>
          </motion.div>

          <motion.div {...fade(0.44)} className="mt-9 flex items-center gap-5 text-muted">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink transition-colors" aria-label="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink transition-colors" aria-label="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
            <span className="h-4 w-px bg-line-strong" />
            <span className="inline-flex items-center gap-2 font-mono text-xs">
              <Clock size={14} className="text-cyan-ink" /> Pune · {time}
            </span>
          </motion.div>
        </div>

        {/* Portrait in a glass frame, sitting inside the 3D orbit */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-[260px] sm:w-[300px] lg:w-[340px] pointer-events-auto"
        >
          <div className="absolute -inset-[2px] rounded-[30px] bg-gradient-brand opacity-70 blur-[1px]" />
          <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--cyan)_35%,transparent),transparent_65%)] opacity-[var(--glow)] blur-2xl" />
          <div className="relative rounded-[28px] overflow-hidden bg-surface-solid aspect-[3/4] group">
            <img
              src={profile.photo}
              alt="Portrait of Amanpreet Singh Sardar"
              className="w-full h-full object-cover object-[50%_20%] scale-[1.02] transition-transform duration-700 group-hover:scale-[1.06] [filter:saturate(0.92)_contrast(1.05)]"
              fetchPriority="high"
            />
            {/* cool colour grade + fade so the photo sits in the dark scene */}
            <div className="absolute inset-0 mix-blend-soft-light bg-[linear-gradient(160deg,color-mix(in_srgb,var(--cyan)_55%,transparent),transparent_45%,color-mix(in_srgb,var(--violet)_60%,transparent))]" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[color-mix(in_srgb,var(--bg)_85%,transparent)] to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl glass px-3 py-2 text-xs font-medium">
              <span className="pulse-dot" />
              {profile.openTo}
            </div>
          </div>

          <motion.div
            className="absolute -left-10 top-10 hidden sm:flex items-center gap-2 glass rounded-full px-3 py-1.5 font-mono text-[11px]"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-cyan-ink">◆</span> AWS Certified
          </motion.div>
          <motion.div
            className="absolute -right-8 top-1/3 hidden sm:flex items-center gap-2 glass rounded-full px-3 py-1.5 font-mono text-[11px]"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          >
            <span className="text-violet-ink">{'{ }'}</span> REST APIs
          </motion.div>
          <motion.div
            className="absolute -left-6 bottom-24 hidden sm:flex items-center gap-2 glass rounded-full px-3 py-1.5 font-mono text-[11px]"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          >
            <span className="text-cyan-ink">λ</span> Serverless
          </motion.div>
        </motion.div>
      </div>

      <a href="#snapshot" className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-muted font-mono text-[11px]" aria-label="Scroll down">
        scroll
        <span className="w-[22px] h-[34px] rounded-full border border-line-strong flex justify-center pt-1.5">
          <motion.span className="w-1 h-2 rounded-full bg-cyan" animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
        </span>
      </a>
    </section>
  )
}
