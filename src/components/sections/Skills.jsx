import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { skillGroups } from '../../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <SectionHeading eyebrow="Technical stack" title={<>Tools I use to turn<br /><span className="gradient-text">ideas into products.</span></>} description="A focused stack covering interface engineering, backend services, deployment, and the details that make products feel complete." />
      <div className="skills-grid">
        {skillGroups.map((group, groupIndex) => {
          const Icon = group.icon
          return (
            <motion.article className={`skill-card glass-card interactive-card skill-${groupIndex + 1}`} key={group.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: groupIndex * 0.08 }}>
              <div className="skill-card-head"><span><Icon /></span><div><small>0{groupIndex + 1}</small><h3>{group.title}</h3></div></div>
              <div className="skill-list">
                {group.skills.map(([name, value]) => (
                  <div className="skill-row" key={name}>
                    <div><span>{name}</span><b>{value}%</b></div>
                    <div className="skill-track"><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: value / 100 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2 }} /></div>
                  </div>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
