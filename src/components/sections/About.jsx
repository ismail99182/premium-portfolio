import { motion } from 'framer-motion'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { education } from '../../data/portfolio'

export default function About() {
  return (
    <section id="about" className="section container">
      <SectionHeading eyebrow="About / Education" title={<>A developer shaped by<br /><span className="gradient-text">craft and curiosity.</span></>} description="Computer science foundations meet a deep focus on thoughtful frontend systems, responsive behavior, and polished user experience." />

      <div className="about-grid">
        <motion.article className="about-statement glass-card interactive-card" initial={{ opacity: 0, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }}>
          <span className="card-index">01</span>
          <p>My work sits between engineering and design—turning complex product needs into interfaces that feel clear, fast, and intentional.</p>
          <a href="#projects">Selected projects <ArrowUpRight size={17} /></a>
          <div className="statement-mark">MI</div>
        </motion.article>

        <div className="timeline">
          {education.map((item, index) => (
            <motion.article className="timeline-item glass-card" key={item.title} initial={{ opacity: 0, x: 35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: index * 0.12 }}>
              <div className="timeline-icon"><GraduationCap /></div>
              <div>
                <span>{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="stat-strip glass-card">
        <div><strong>06</strong><span>Portfolio projects</span></div>
        <div><strong>12+</strong><span>Core technologies</span></div>
        <div><strong>95%</strong><span>Frontend proficiency</span></div>
        <div><strong>2026</strong><span>CS graduation track</span></div>
      </div>
    </section>
  )
}
