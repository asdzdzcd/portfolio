import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'

const links = [
  { id: 'about', label: 'About' },
  { id: 'ask', label: 'Ask API' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#05070D' : '#F7F8FA')
    try {
      localStorage.setItem('theme', theme)
    } catch {}
    window.dispatchEvent(new CustomEvent('themechange', { detail: theme }))
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

export default function Navbar() {
  const [theme, toggle] = useTheme()
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!onHome) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [onHome])

  const href = (id) => (onHome ? `#${id}` : `/#${id}`)

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto max-w-7xl flex items-center justify-between gap-4 rounded-2xl px-4 h-16 transition-all duration-300 ${
          scrolled ? 'glass' : 'border border-transparent'
        }`}
        aria-label="Primary"
      >
        <Link to="/" className="flex items-center gap-3 group" aria-label="Home">
          <span className="relative grid place-items-center w-10 h-10 rounded-xl font-display font-bold text-cyan-ink border border-line-strong bg-surface gradient-border">
            AS
          </span>
          <span className="hidden sm:block font-mono text-xs text-muted group-hover:text-ink transition-colors">amanpreet.cloud</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={href(l.id)}
                className={`relative isolate px-3.5 py-2 text-sm rounded-lg transition-colors ${
                  active === l.id ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-surface-hi -z-10" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            className="grid place-items-center w-10 h-10 rounded-xl border border-line-strong bg-surface text-muted hover:text-ink transition-colors"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href={profile.resume}
            download
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-xl border text-sm font-semibold text-cyan-ink border-[color-mix(in_srgb,var(--cyan)_45%,transparent)] hover:bg-[color-mix(in_srgb,var(--cyan)_10%,transparent)] transition-colors"
          >
            <Download size={16} /> Download Resume
          </a>
          <button
            className="lg:hidden grid place-items-center w-10 h-10 rounded-xl border border-line-strong bg-surface"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-bg/80 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex justify-end p-6">
              <button className="grid place-items-center w-11 h-11 rounded-xl border border-line-strong bg-surface" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <ul className="px-8 mt-4 space-y-2">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <a href={href(l.id)} onClick={() => setOpen(false)} className="block py-3 font-display text-3xl font-bold border-b border-line">
                    <span className="font-mono text-sm text-cyan-ink mr-3">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-8 mt-8">
              <a href={profile.resume} download className="btn btn-primary w-full justify-center">
                <Download size={16} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
