import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const smoothX = useSpring(x, { stiffness: 500, damping: 34 })
  const smoothY = useSpring(y, { stiffness: 500, damping: 34 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    const move = (event) => { x.set(event.clientX); y.set(event.clientY) }
    const over = (event) => setActive(Boolean(event.target.closest('a, button, input, textarea, .interactive-card')))
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over) }
  }, [x, y])

  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} />
      <motion.div className={`cursor-ring ${active ? 'active' : ''}`} style={{ x: smoothX, y: smoothY }} />
    </>
  )
}
