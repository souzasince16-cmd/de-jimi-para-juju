import confetti from 'canvas-confetti'
import { Heart, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { KuromiHeartIcon, RibbonBowIcon } from './FloatingStickers'

interface IntroGateProps {
  onOpen: () => void
}

export function IntroGate({ onOpen }: IntroGateProps) {
  const handleUnlock = () => {
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.58 },
      colors: ['#ff6fb5', '#c084fc', '#fbcfe8', '#ffffff'],
    })
    onOpen()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09060d] px-5 cute-grid-bg"
    >
      <div className="relative w-full max-w-md">
        <motion.div
          animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-8 -left-4 z-10"
        >
          <RibbonBowIcon className="w-12 h-12 drop-shadow-[0_0_18px_rgba(255,105,180,0.65)]" />
        </motion.div>

        <motion.div
          animate={{ y: [6, -6, 6], rotate: [5, -5, 5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-7 -right-3 z-10"
        >
          <KuromiHeartIcon className="w-11 h-11 drop-shadow-[0_0_18px_rgba(192,132,252,0.65)]" />
        </motion.div>

        <motion.div
          initial={{ y: 24, opacity: 0, scale: 0.94 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card pink-glow relative overflow-hidden rounded-3xl p-8 text-center"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-400/30 bg-pink-500/15">
            <motion.div
              animate={{ scale: [1, 1.16, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Heart className="h-8 w-8 fill-pink-400 text-pink-300" />
            </motion.div>
          </div>

          <p className="font-mono-code mb-2 text-xs tracking-[0.22em] text-pink-300/80 uppercase">
            CWB ✈️ SP • mensagem especial
          </p>

          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            ei, <span className="text-pink-400">filinha</span>...
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            o <span className="font-semibold text-purple-300">papai</span> preparou um cantinho só seu,
            com a sua vibe, sua música e tudo que eu gosto em você.
          </p>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-pink-200/75">
            <Sparkles className="h-3.5 w-3.5 text-pink-400" />
            <span>para: Juju</span>
            <span>•</span>
            <span>de: Jimi</span>
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
          </div>

          <motion.button
            type="button"
            onClick={handleUnlock}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 px-6 py-3.5 font-display text-base font-semibold text-white shadow-[0_10px_30px_rgba(236,72,153,0.45)] transition hover:brightness-110"
          >
            <span>abrir cartinha</span>
            <span>🎀</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )
}
