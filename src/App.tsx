import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ChaptersSection } from './components/ChaptersSection'
import { FloatingStickers } from './components/FloatingStickers'
import { IntroGate } from './components/IntroGate'
import { ProfileHero } from './components/ProfileHero'
import { Scene3DBackground } from './components/Scene3DBackground'

export function App() {
  const [opened, setOpened] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#09060d] cute-grid-bg">
      <Scene3DBackground />

      <AnimatePresence>
        {!opened && <IntroGate onOpen={() => setOpened(true)} />}
      </AnimatePresence>

      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-40 h-1 origin-left bg-gradient-to-r from-pink-500 via-fuchsia-400 to-purple-500"
      />

      <FloatingStickers />

      {opened && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 flex min-h-screen flex-col items-center"
        >
          <ProfileHero />
          <ChaptersSection />
        </motion.main>
      )}
    </div>
  )
}

export default App
