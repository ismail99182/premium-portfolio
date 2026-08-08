import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import './App.css'
import Navbar from './components/layout/Navbar'
import AmbientBackground from './components/effects/AmbientBackground'
import CustomCursor from './components/effects/CustomCursor'
import LoadingScreen from './components/effects/LoadingScreen'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 })

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    let frame

    const update = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(update)
    }

    frame = requestAnimationFrame(update)
    const timer = window.setTimeout(() => setLoading(false), 1450)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <CustomCursor />
      <AmbientBackground />
      <div className="site-shell">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
