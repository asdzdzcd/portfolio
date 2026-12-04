import { motion, useScroll, useSpring } from 'motion/react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About, { Snapshot } from '../components/About'
import AskApi from '../components/AskApi'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Journey from '../components/Journey'
import Contact, { Footer } from '../components/Contact'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })
  return <motion.div style={{ scaleX: x }} className="fixed top-0 inset-x-0 h-[2px] origin-left bg-gradient-brand z-[60]" />
}

export default function Home() {
  return (
    <div className="relative dot-grid">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Snapshot />
        <About />
        <AskApi />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
