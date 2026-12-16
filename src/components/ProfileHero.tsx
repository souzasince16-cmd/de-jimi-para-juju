import { useState } from 'react'
import confetti from 'canvas-confetti'
import { Disc3, ExternalLink, Heart, Pause, Play } from 'lucide-react'
import { motion } from 'motion/react'
import { musicEngine } from '../utils/musicEngine'
import { RibbonBowIcon } from './FloatingStickers'
import { CrystalHeart3D, Tilt3DCard } from './Object3D'

export function ProfileHero() {
  const [playing, setPlaying] = useState(() => musicEngine.isPlaying())
  const [hugs, setHugs] = useState(1)

  const toggleMusic = () => {
    if (playing) {
      musicEngine.pause()
      setPlaying(false)
    } else {
      musicEngine.start()
      setPlaying(true)
    }
  }

  const sendHug = () => {
    setHugs((h) => h + 1)
    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#ff6fb5', '#f472b6', '#c084fc', '#ffffff'],
    })
  }

  return (
    <section className="relative z-10 mx-auto w-full max-w-[460px] px-4 pt-6 pb-6">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card mb-5 flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <motion.div
            animate={playing ? { rotate: 360 } : { rotate: 0 }}
            transition={playing ? { duration: 4, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pink-500/20 text-pink-300"
          >
            <Disc3 className="h-5 w-5" />
          </motion.div>
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-semibold text-white">
              LilGiela — merdas acontecem
            </p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <div className="flex h-2.5 items-end gap-0.5">
                {[0.5, 1, 0.7, 0.9, 0.6].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={playing ? { scaleY: [0.3, h, 0.3] } : { scaleY: 0.3 }}
                    transition={
                      playing
                        ? { duration: 0.6 + i * 0.1, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.2 }
                    }
                    style={{ originY: 1 }}
                    className="h-2.5 w-0.5 rounded-full bg-pink-400"
                  />
                ))}
              </div>
              <span className="truncate font-mono-code text-[10px] text-pink-200/75">
                {playing ? 'tocando pra você' : 'pausado'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href="https://open.spotify.com/search/LilGiela%20merdas%20acontecem"
            target="_blank"
            rel="noreferrer"
            aria-label="Ouvir no Spotify"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-pink-200 transition hover:bg-pink-500/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={playing ? 'Pausar música' : 'Tocar música'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md shadow-pink-500/25"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-white" />}
          </button>
        </div>
      </motion.div>

      <Tilt3DCard>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card pink-glow relative overflow-hidden rounded-[2rem] p-5 text-center"
        >
          <div className="absolute top-3 left-3 z-20">
            <RibbonBowIcon className="h-8 w-8 drop-shadow-[0_0_12px_rgba(255,105,180,0.6)]" />
          </div>
          <div className="absolute top-2 right-2 z-20 scale-75">
            <CrystalHeart3D />
          </div>

          <div
            style={{ transform: 'translateZ(24px)' }}
            className="mx-auto mt-2 w-44 overflow-hidden rounded-3xl border border-pink-400/35 bg-[#150c20] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
          >
            <img
              src="photos/couple-hug.png"
              alt="Jimi e Juju"
              className="aspect-[4/5] w-full rounded-[1.15rem] object-cover"
            />
          </div>

          <div style={{ transform: 'translateZ(18px)' }} className="mt-4">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white">
              de <span className="text-purple-300">Jimi</span> para{' '}
              <span className="font-serif-italic font-normal text-pink-400">Juju</span>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              para a minha filinha — um pedacinho do que eu sinto por você, feito pra você sorrir hoje.
            </p>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={sendHug}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2.5 font-display text-xs font-semibold text-white shadow-lg shadow-pink-500/30"
            >
              <Heart className="h-3.5 w-3.5 fill-white" />
              <span>mandar abraço ({hugs})</span>
            </motion.button>
          </div>
        </motion.div>
      </Tilt3DCard>
    </section>
  )
}
