import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { projects } from '../../data/portfolio'
import { GitHubIcon } from '../../icons/BrandIcons'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], ['5deg', '-5deg']), { stiffness: 180, damping: 22 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], ['-5deg', '5deg']), { stiffness: 180, damping: 22 })

  const move = (event) => {
    const bounds = ref.current.getBoundingClientRect()
    x.set((event.clientX - bounds.left) / bounds.width - 0.5)
    y.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  return (
    <motion.article ref={ref} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }} style={{ rotateX, rotateY, transformPerspective: 900 }} className={`project-card tone-${project.tone} ${project.featured ? 'featured' : ''} interactive-card`} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }}>
      <div className="project-preview">
        <div className="preview-toolbar"><i /><i /><i /><span>{project.title.toLowerCase().replaceAll(' ', '-')}.dev</span></div>
        <div className="preview-canvas"><span>{project.title.slice(0, 2).toUpperCase()}</span><div /><div /><div /></div>
        <div className="project-status">{project.status}</div>
      </div>
      <div className="project-body">
        <span className="project-number">0{index + 1}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.href ? <a href={project.href} target="_blank" rel="noreferrer"><GitHubIcon size={17} /> View repository <ArrowUpRight size={16} /></a> : <span className="project-phase">Currently in {project.status === 'Coming Soon' ? 'development' : 'planning'}</span>}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section container">
      <div className="heading-split">
        <SectionHeading eyebrow="Selected work" title={<>Products built with<br /><span className="gradient-text">purpose and precision.</span></>} />
        <p>From maintenance systems and real-time data to conversational AI and education platforms.</p>
      </div>
      <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div>
    </section>
  )
}
