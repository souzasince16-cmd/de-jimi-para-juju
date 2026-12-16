import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { Heart } from 'lucide-react'
import { motion } from 'motion/react'
import { musicEngine } from '../utils/musicEngine'
import { CrystalHeart3D } from './Object3D'

interface IntroGateProps {
  onOpen: () => void
}

export function IntroGate({ onOpen }: IntroGateProps) {
  useEffect(() => {
    musicEngine.preload()
  }, [])
  const handleUnlock = () => {
    musicEngine.start()
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#ff6fb5', '#c084fc', '#fbcfe8', '#ffffff'],
    })
    onOpen()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(12px)' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07040b]/95 px-5 backdrop-blur-xl"
    >
      <motion.div
        initial={{ y: 20, opacity: 0, scale: 0.94 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card pink-glow relative w-full max-w-[380px] rounded-[2rem] p-7 text-center"
      >
        <div className="mx-auto mb-3 flex justify-center">
          <CrystalHeart3D />
        </div>

        <p className="font-mono-code text-[11px] tracking-[0.2em] text-pink-300/80 uppercase">
          de Jimi para Juju
        </p>

        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
          oi, <span className="text-pink-400">filinha</span> 🖤
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          coloque o som no máximo e abre com calma. o papai guardou umas palavras e uns sonhos nossos aqui dentro.
        </p>

        <motion.button
          type="button"
          onClick={handleUnlock}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 px-6 py-4 font-display text-base font-semibold text-white shadow-[0_10px_30px_rgba(236,72,153,0.45)]"
        >
          <Heart className="h-4 w-4 fill-white" />
          <span>abrir cartinha</span>
          <span>🎀</span>
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
