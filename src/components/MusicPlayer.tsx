import { useEffect, useRef, useState } from 'react'
import { Disc3, ExternalLink, Headphones, Pause, Play, Volume2 } from 'lucide-react'
import { motion } from 'motion/react'

interface Track {
  id: string
  title: string
  artist: string
  vibe: string
  note: string
  searchUrl: string
  chords: number[][]
}

const TRACKS: Track[] = [
  {
    id: 'lilgiela',
    title: 'merdas acontecem',
    artist: 'LilGiela',
    vibe: 'favorita da Juju',
    note: 'sua música favorita — e eu já comecei a ouvir só por sua causa 🖤🎧',
    searchUrl: 'https://open.spotify.com/search/LilGiela%20merdas%20acontecem',
    chords: [
      [261.63, 311.13, 392.0, 466.16],
      [233.08, 277.18, 349.23, 415.3],
      [207.65, 246.94, 311.13, 392.0],
      [196.0, 233.08, 293.66, 349.23],
    ],
  },
  {
    id: 'emotrap',
    title: 'madrugada em sp & cwb',
    artist: 'vibe emotrap',
    vibe: 'cute core × dark',
    note: 'fone no ouvido, luz roxa no quarto e pensando em quando vou te ver',
    searchUrl: 'https://www.youtube.com/results?search_query=LilGiela+merdas+acontecem',
    chords: [
      [293.66, 349.23, 440.0, 523.25],
      [261.63, 311.13, 392.0, 466.16],
      [220.0, 261.63, 329.63, 392.0],
      [246.94, 293.66, 369.99, 440.0],
    ],
  },
  {
    id: 'sertanejo',
    title: 'aquele sertanejo',
    artist: 'playlist da filinha',
    vibe: 'modão & carinho',
    note: 'pra quando você quiser variar do trap e cantar junto comigo no carro',
    searchUrl: 'https://open.spotify.com/search/sertanejo%20romantico',
    chords: [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 440.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
    ],
  },
]

export function MusicPlayer() {
  const [activeId, setActiveId] = useState<string>(TRACKS[0].id)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const intervalRef = useRef<number | null>(null)
  const stepRef = useRef(0)

  const activeTrack = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0]

  const stopAudio = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const playChord = (freqs: number[]) => {
    const ctx = audioCtxRef.current
    if (!ctx) return

    const now = ctx.currentTime
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(0.001, now)
    masterGain.gain.exponentialRampToValueAtTime(0.055, now + 0.35)
    masterGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.9)
    masterGain.connect(ctx.destination)

    freqs.forEach((freq) => {
      const osc = ctx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now)
      osc.connect(masterGain)
      osc.start(now)
      osc.stop(now + 1.95)
    })
  }

  useEffect(() => {
    if (!isPlaying) {
      stopAudio()
      return
    }

    if (!audioCtxRef.current) {
      const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      audioCtxRef.current = new AudioContextCtor()
    }
    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume()
    }

    stepRef.current = 0
    playChord(activeTrack.chords[0])
    intervalRef.current = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % activeTrack.chords.length
      playChord(activeTrack.chords[stepRef.current])
    }, 2000)

    return () => stopAudio()
  }, [isPlaying, activeTrack])

  useEffect(() => {
    return () => {
      stopAudio()
      if (audioCtxRef.current) {
        void audioCtxRef.current.close()
      }
    }
  }, [])

  return (
    <section className="relative z-10 mx-auto max-w-5xl px-5 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="glass-card rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/20 text-pink-300">
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono-code text-[11px] tracking-widest text-pink-300/80 uppercase">
                trilha sonora da Juju
              </p>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                tocando no fone do papai
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {TRACKS.map((track) => {
              const selected = track.id === activeId
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveId(track.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    selected ? 'text-white' : 'text-zinc-400 hover:text-pink-200'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="activeTrackPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/80 to-purple-500/80"
                    />
                  )}
                  <span className="relative z-10">{track.vibe}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-6 grid items-center gap-6 rounded-2xl border border-white/10 bg-black/35 p-5 sm:grid-cols-[auto_1fr_auto]">
          <motion.div
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={isPlaying ? { duration: 6, repeat: Infinity, ease: 'linear' } : { duration: 0.4 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-pink-400/40 bg-gradient-to-br from-pink-500/30 via-purple-600/30 to-black shadow-[0_0_25px_rgba(244,114,182,0.25)]"
          >
            <Disc3 className="h-10 w-10 text-pink-300" />
          </motion.div>

          <div className="text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="rounded-md bg-pink-500/20 px-2 py-0.5 font-mono-code text-[11px] text-pink-300">
                {activeTrack.artist}
              </span>
              {isPlaying && (
                <span className="inline-flex items-center gap-1 font-mono-code text-[11px] text-purple-300">
                  <Volume2 className="h-3 w-3" /> synth lo-fi ativo
                </span>
              )}
            </div>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
              “{activeTrack.title}”
            </h3>
            <p className="mt-1 text-sm text-zinc-300">{activeTrack.note}</p>

            <div className="mt-4 flex h-5 items-end justify-center gap-1 sm:justify-start">
              {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.95, 0.65, 0.8, 0.5, 0.7].map((h, i) => (
                <motion.span
                  key={i}
                  animate={
                    isPlaying
                      ? { scaleY: [0.3, h, 0.25, h * 0.85, 0.3] }
                      : { scaleY: 0.25 }
                  }
                  transition={
                    isPlaying
                      ? { duration: 0.7 + (i % 4) * 0.15, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.3 }
                  }
                  style={{ originY: 1 }}
                  className="h-5 w-1.5 rounded-full bg-gradient-to-t from-pink-500 to-purple-300"
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2.5 sm:items-end">
            <motion.button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-3 font-display text-sm font-semibold text-white shadow-lg shadow-pink-500/25"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-white" />}
              <span>{isPlaying ? 'pausar vibe' : 'tocar vibe'}</span>
            </motion.button>

            <a
              href={activeTrack.searchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-code text-xs text-pink-300/85 underline-offset-4 hover:text-pink-200 hover:underline"
            >
              <span>ouvir original</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
