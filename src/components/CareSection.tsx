import { useState } from 'react'
import confetti from 'canvas-confetti'
import { HeartHandshake, MessageCircleHeart, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { KuromiHeartIcon, RibbonBowIcon } from './FloatingStickers'

const CARE_ITEMS = [
  {
    id: 'dia',
    emoji: '🖤',
    label: 'quando seu dia tá pesado',
    title: 'o papai tá aqui pra você',
    text: 'pode desabafar, mandar áudio ou só ficar quietinha comigo. eu gosto demais de cuidar de você e deixar seu dia mais leve.',
  },
  {
    id: 'musica',
    emoji: '🎧',
    label: 'quando você coloca LilGiela',
    title: '“merdas acontecem” no fone',
    text: 'tô aprendendo a gostar de cada som que você ama — porque tudo que faz parte do seu mundo me deixa mais perto de você.',
  },
  {
    id: 'estilo',
    emoji: '🎀',
    label: 'quando você manda foto do look',
    title: 'a mais estilosa de SP',
    text: 'do seu cabelo lindo até os mínimos detalhes cute core, você consegue ficar perfeita sem nem fazer esforço.',
  },
  {
    id: 'sp',
    emoji: '✈️',
    label: 'quando a saudade bate',
    title: 'logo eu colo aí em SP',
    text: 'saindo de Curitiba só pra te dar aquele abraço de 1,83m em 1,61m e cuidar da minha filinha pessoalmente.',
  },
]

export function CareSection() {
  const [activeCare, setActiveCare] = useState(CARE_ITEMS[0].id)
  const [accepted, setAccepted] = useState(false)

  const current = CARE_ITEMS.find((item) => item.id === activeCare) ?? CARE_ITEMS[0]

  const handleAccept = () => {
    setAccepted(true)
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.65 },
      colors: ['#ff6fb5', '#f472b6', '#c084fc', '#fbcfe8', '#ffffff'],
    })
  }

  return (
    <section className="relative z-10 mx-auto max-w-5xl px-5 pt-8 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="glass-card rounded-3xl p-6 sm:p-9"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300">
            <HeartHandshake className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono-code text-[11px] tracking-widest text-purple-300/80 uppercase">
              jeitinho do papai
            </p>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              coisas que eu amo em cuidar de você
            </h2>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {CARE_ITEMS.map((item) => {
            const isSelected = item.id === activeCare
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveCare(item.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`relative cursor-pointer rounded-2xl border px-4 py-2.5 text-xs font-medium transition sm:text-sm ${
                  isSelected
                    ? 'border-pink-400/50 text-white'
                    : 'border-white/10 bg-white/5 text-zinc-300 hover:border-pink-400/30 hover:text-pink-200'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="careTabBg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500/35 to-purple-500/35"
                  />
                )}
                <span className="relative z-10">
                  {item.emoji} {item.label}
                </span>
              </motion.button>
            )
          })}
        </div>

        <div className="mt-6 min-h-[126px] rounded-2xl border border-pink-400/20 bg-black/40 p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-center gap-2 text-pink-300">
                <Sparkles className="h-4 w-4" />
                <h3 className="font-display text-xl font-bold text-white">{current.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                {current.text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="glass-card pink-glow relative mt-10 overflow-hidden rounded-3xl p-8 text-center sm:p-10"
      >
        <div className="mx-auto mb-4 flex items-center justify-center gap-3">
          <RibbonBowIcon className="h-9 w-9" />
          <KuromiHeartIcon className="h-9 w-9" />
        </div>

        <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
          a gente ainda não namora, <span className="text-pink-400">mas...</span>
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          eu fiz esse site inteiro só pra arrancar um sorriso seu hoje, filinha.
          quando eu conseguir ir pra SP, me promete um abraço bem apertado?
        </p>

        <div className="mt-7 flex justify-center">
          {!accepted ? (
            <motion.button
              type="button"
              onClick={handleAccept}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 px-7 py-4 font-display text-base font-semibold text-white shadow-[0_12px_32px_rgba(236,72,153,0.45)]"
            >
              <MessageCircleHeart className="h-5 w-5" />
              <span>prometo sim, papai 🖤🎀</span>
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2.5 rounded-2xl border border-pink-400/40 bg-pink-500/20 px-6 py-3.5 font-display text-base font-semibold text-pink-200"
            >
              <span>combinado então, minha filinha ♥ tô contando os dias!</span>
            </motion.div>
          )}
        </div>

        <p className="mt-8 font-mono-code text-xs text-zinc-400">
          feito com carinho por Jimi (CWB) para Juju (SP) • 2026
        </p>
      </motion.div>
    </section>
  )
}
