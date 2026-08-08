import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer container">
      <a className="brand" href="#home"><span className="brand-mark">MI</span><span>Muhammad Ismail</span></a>
      <p>Frontend developer crafting responsive, high-performance product experiences.</p>
      <a className="back-top magnetic" href="#home" aria-label="Back to top"><ArrowUp /></a>
    </footer>
  )
}
