import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, LoaderCircle, Mail, MessageCircle } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { socialLinks } from '../../data/portfolio'
import { GitHubIcon, LinkedInIcon } from '../../icons/BrandIcons'

const contacts = [
  { label: 'Email', value: 'shaheensdevelopers@gmail.com', href: socialLinks.email, icon: Mail },
  { label: 'GitHub', value: '@ismail99182', href: socialLinks.github, icon: GitHubIcon },
  { label: 'LinkedIn', value: 'Muhammad Ismail', href: socialLinks.linkedin, icon: LinkedInIcon },
  { label: 'WhatsApp', value: '+92 331 2283462', href: socialLinks.whatsapp, icon: MessageCircle },
]

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const body = new URLSearchParams(new FormData(event.currentTarget)).toString()
      const response = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
      if (!response.ok) throw new Error('Unable to send your message right now.')
      event.currentTarget.reset()
      setStatus('success')
    } catch (submissionError) {
      setError(submissionError.message)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section container contact-section">
      <SectionHeading eyebrow="Contact" title={<>Have a product in mind?<br /><span className="gradient-text">Let’s make it real.</span></>} description="Open to frontend opportunities, product collaborations, and thoughtful web projects." />
      <div className="contact-grid">
        <motion.div className="contact-panel glass-card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className="contact-lead">Good products start with a clear conversation.</p>
          <div className="contact-links">
            {contacts.map(({ label, value, href, icon: Icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span><Icon /></span><div><small>{label}</small><strong>{value}</strong></div><ArrowUpRight />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form name="portfolio-contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} className="contact-form glass-card" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <input type="hidden" name="form-name" value="portfolio-contact" />
          <p className="hidden-field"><label>Do not fill this out: <input name="bot-field" /></label></p>
          <div className="form-row">
            <label><input name="name" required placeholder=" " autoComplete="name" /><span>Your name</span></label>
            <label><input name="email" type="email" required placeholder=" " autoComplete="email" /><span>Email address</span></label>
          </div>
          <label><input name="subject" required placeholder=" " /><span>What are you building?</span></label>
          <label><textarea name="message" required placeholder=" " rows="5" /><span>Tell me about the project</span></label>
          <button className="button button-primary form-submit" type="submit" disabled={status === 'sending' || status === 'success'}>
            {status === 'sending' && <LoaderCircle className="spin" />}
            {status === 'success' && <Check />}
            {status === 'idle' || status === 'error' ? 'Send message' : status === 'sending' ? 'Sending' : 'Message sent'}
            {status !== 'sending' && status !== 'success' && <ArrowUpRight />}
          </button>
          <div className="form-message" aria-live="polite">
            {status === 'success' && 'Thanks — your message is on its way. I’ll get back to you soon.'}
            {status === 'error' && error}
          </div>
        </motion.form>
      </div>
    </section>
  )
}
