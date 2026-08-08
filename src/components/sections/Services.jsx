import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { services } from '../../data/portfolio'

export default function Services() {
  return (
    <section id="services" className="section container">
      <SectionHeading eyebrow="Capabilities" title={<>How I help digital<br /><span className="gradient-text">products take shape.</span></>} description="A practical blend of interface engineering, product thinking, and production-minded delivery." />
      <div className="services-list">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <motion.article key={service.title} className="service-row interactive-card" initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: index * 0.08 }}>
              <span className="service-number">0{index + 1}</span><div className="service-icon"><Icon /></div><h3>{service.title}</h3><p>{service.description}</p><ArrowUpRight className="service-arrow" />
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
