import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
      <motion.div className="loader-mark" initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.55 }}>MI</motion.div>
      <div className="loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }} /></div>
      <span className="loader-copy">Designing the details</span>
    </motion.div>
  )
}
