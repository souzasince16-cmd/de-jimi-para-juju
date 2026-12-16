import { MapPin, Plane, Ruler } from 'lucide-react'
import { motion } from 'motion/react'

export function UsMetrics() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-5 py-10">
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/20 px-3 py-1 font-mono-code text-xs text-purple-200">
                <Plane className="h-3.5 w-3.5 text-pink-400" />
                ponte aérea
              </span>
              <span className="font-mono-code text-xs text-pink-300">~408 km</span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-white">
              Curitiba <span className="text-pink-400">→</span> São Paulo
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              hoje a gente tá separado por uns quilômetros, mas quando der eu quero muito ir pra SP
              te ver de perto, te dar esse abraço ao vivo e cuidar de você.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center justify-between text-xs font-medium">
              <div className="flex items-center gap-1.5 text-purple-200">
                <MapPin className="h-3.5 w-3.5 text-purple-400" />
                <span>CWB (papai)</span>
              </div>
              <div className="flex items-center gap-1.5 text-pink-200">
                <span>SP (filinha)</span>
                <MapPin className="h-3.5 w-3.5 text-pink-400" />
              </div>
            </div>

            <div className="relative mt-4 h-12 w-full">
              <svg viewBox="0 0 320 56" className="h-full w-full overflow-visible" fill="none">
                <path
                  d="M 14 44 Q 160 -10 306 44"
                  stroke="url(#routeGrad)"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="routeGrad" x1="14" y1="44" x2="306" y2="44" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#c084fc" />
                    <stop offset="1" stopColor="#ff6fb5" />
                  </linearGradient>
                </defs>
              </svg>

              <motion.div
                animate={{
                  left: ['4%', '48%', '92%'],
                  top: ['64%', '6%', '64%'],
                }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 text-base drop-shadow-[0_0_10px_rgba(255,105,180,0.9)]"
              >
                💗
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/20 px-3 py-1 font-mono-code text-xs text-pink-200">
                <Ruler className="h-3.5 w-3.5 text-pink-400" />
                diferença de altura
              </span>
              <span className="font-mono-code text-xs text-purple-300">22 cm</span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-white">
              o encaixe perfeito 🖤
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              1,83m e 1,61m: literalmente a medida exata pra você encaixar certinho no meu abraço
              enquanto eu fico fazendo carinho no seu cabelo.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 items-end gap-4 rounded-2xl border border-white/10 bg-black/35 p-5">
            <div className="flex flex-col items-center">
              <span className="mb-2 font-mono-code text-xs text-purple-200">1,83m • 71kg</span>
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: 112 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-16 items-end justify-center rounded-t-2xl border border-purple-400/40 bg-gradient-to-t from-purple-600/40 to-purple-400/25 pb-3"
              >
                <span className="font-display text-xs font-semibold text-purple-100">Jimi</span>
              </motion.div>
            </div>

            <div className="flex flex-col items-center">
              <span className="mb-2 font-mono-code text-xs text-pink-200">1,61m • 64kg</span>
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: 84 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-16 items-end justify-center rounded-t-2xl border border-pink-400/40 bg-gradient-to-t from-pink-600/45 to-pink-400/25 pb-3"
              >
                <span className="font-display text-xs font-semibold text-pink-100">Juju</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
