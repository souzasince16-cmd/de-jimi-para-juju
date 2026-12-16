import { useState } from 'react'
import confetti from 'canvas-confetti'
import { Heart, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { KuromiHeartIcon, RibbonBowIcon } from './FloatingStickers'

const TAGS = ['cute core 🎀', 'emotrap 🦇', 'cwb ✈️ sp', 'cuidar de você 🖤']

export function HeroSection() {
  const [hugs, setHugs] = useState(1)

  const handleHug = () => {
    setHugs((prev) => prev + 1)
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.65 },
      colors: ['#ff6fb5', '#f472b6', '#c084fc', '#ffffff'],
    })
  }

  return (
    <section className="relative z-10 mx-auto max-w-5xl px-5 pt-14 pb-16 sm:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-1.5 text-xs font-medium text-pink-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-pink-400" />
            <span>feito pra deixar a minha filinha feliz</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-white sm:text-6xl">
            de{' '}
            <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-pink-400 bg-clip-text text-transparent">
              Jimi
            </span>{' '}
            para{' '}
            <span className="font-serif-italic font-normal text-pink-400">
              Juju
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            a gente ainda tá se conhecendo e flertando, mas eu já gosto demais do seu jeitinho,
            do seu estilo absurdo de lindo e de{' '}
            <span className="font-medium text-pink-300">cuidar de você</span> mesmo de longe.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {TAGS.map((tag, idx) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + idx * 0.08 }}
                whileHover={{ y: -2, scale: 1.04 }}
                className="rounded-full border border-purple-400/25 bg-white/5 px-3.5 py-1.5 font-mono-code text-xs text-purple-200"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              type="button"
              onClick={handleHug}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-3 font-display text-sm font-semibold text-white shadow-[0_10px_28px_rgba(236,72,153,0.38)]"
            >
              <Heart className="h-4 w-4 fill-white" />
              <span>mandar um abraço pro papai</span>
            </motion.button>

            <motion.div
              key={hugs}
              initial={{ scale: 0.85, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              className="rounded-2xl border border-pink-400/20 bg-white/5 px-4 py-2.5 font-mono-code text-xs text-pink-200"
            >
              abraços guardados: <span className="font-bold text-pink-400">{hugs}</span> 🖤
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <motion.div
            animate={{ y: [-7, 7, -7], rotate: [-6, 4, -6] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-5 -right-4 z-20"
          >
            <RibbonBowIcon className="h-12 w-12 drop-shadow-[0_0_15px_rgba(255,105,180,0.7)]" />
          </motion.div>

          <motion.div
            animate={{ y: [6, -6, 6], rotate: [4, -4, 4] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-4 -left-4 z-20"
          >
            <KuromiHeartIcon className="h-11 w-11 drop-shadow-[0_0_15px_rgba(192,132,252,0.7)]" />
          </motion.div>

          <div className="glass-card pink-glow relative overflow-hidden rounded-[2rem] p-3">
            <div className="overflow-hidden rounded-[1.5rem] bg-[#170f21]">
              <img
                src="photos/couple-hug.png"
                alt="Jimi e Juju abraçados"
                className="aspect-[4/5] w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-2 pb-1">
              <div>
                <p className="font-display text-sm font-semibold text-white">papai &amp; filinha</p>
                <p className="font-mono-code text-[11px] text-pink-300/80">juntos mesmo a 408 km</p>
              </div>
              <span className="rounded-full bg-pink-500/20 px-3 py-1 text-xs text-pink-300">
                ♥ juntos ♥
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
