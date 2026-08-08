import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import profileImg from '../../assets/ismail.png'
import { socialLinks } from '../../data/portfolio'
import { GitHubIcon, LinkedInIcon } from '../../icons/BrandIcons'

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }

export default function Hero() {
  return (
    <section id="home" className="hero-section container">
      <motion.div className="hero-copy" initial="hidden" animate="visible" transition={{ staggerChildren: 0.1, delayChildren: 1.25 }}>
        <motion.div variants={reveal} className="availability"><span /> Available for select opportunities</motion.div>
        <motion.p variants={reveal} className="hero-kicker">Frontend engineer · UI developer</motion.p>
        <motion.h1 variants={reveal}>Building interfaces<br />with <span>signal, not noise.</span></motion.h1>
        <motion.p variants={reveal} className="hero-intro">I’m <strong>Muhammad Ismail</strong>, crafting high-performance, responsive, and beautiful user interfaces with modern React and Tailwind CSS.</motion.p>
        <motion.div variants={reveal} className="hero-actions">
          <a className="button button-primary magnetic" href="#projects">Explore work <ArrowDownRight size={18} /></a>
          <a className="button button-secondary magnetic" href="#contact">Hire me <ArrowUpRight size={18} /></a>
        </motion.div>
        <motion.div variants={reveal} className="social-row" aria-label="Social links">
          <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>
          <a href={socialLinks.email} aria-label="Email"><Mail /></a>
        </motion.div>
      </motion.div>

      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.9, delay: 1.35 }}>
        <div className="portrait-orbit orbit-one"><span>React</span></div>
        <div className="portrait-orbit orbit-two"><span>Vite</span></div>
        <div className="portrait-card interactive-card">
          <div className="portrait-frame">
            <img src={profileImg} alt="Muhammad Ismail, frontend developer" width="1024" height="1024" fetchPriority="high" />
          </div>
          <div className="portrait-meta">
            <div><span>Based in</span><strong>Pakistan</strong></div>
            <div><span>Focus</span><strong>Product UI</strong></div>
          </div>
        </div>
        <div className="code-pill code-pill-one"><i /> react / vite</div>
        <div className="code-pill code-pill-two">95% frontend</div>
      </motion.div>

      <div className="hero-footnote"><span>Scroll to explore</span><div /></div>
    </section>
  )
}
