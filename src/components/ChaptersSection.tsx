import { useState } from 'react'
import confetti from 'canvas-confetti'
import { BookHeart, MessageCircleHeart, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Tilt3DCard } from './Object3D'

interface PhotoItem {
  id: string
  src: string
  caption: string
}

const PHOTOS: PhotoItem[] = [
  {
    id: 'selfie',
    src: 'photos/juju-selfie.png',
    caption: 'essa carinha que me desmonta inteiro toda vez que eu olho.',
  },
  {
    id: 'kuromi',
    src: 'photos/kuromi-hoodie.jpg',
    caption: 'seu estilo, suas unhas, cada detalhe seu é absurdo de lindo.',
  },
  {
    id: 'crocs',
    src: 'photos/crocs-sanrio.png',
    caption: 'até nos mínimos detalhes você tem a vibe mais perfeita.',
  },
  {
    id: 'hair',
    src: 'photos/hair-jm.jpg',
    caption: 'seu cabelo lindo que dá vontade de ficar fazendo carinho por horas.',
  },
]

export function ChaptersSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null)
  const [promised, setPromised] = useState(false)

  const handlePromise = () => {
    setPromised(true)
    confetti({
      particleCount: 115,
      spread: 85,
      origin: { y: 0.68 },
      colors: ['#ff6fb5', '#f472b6', '#c084fc', '#fbcfe8', '#ffffff'],
    })
  }

  return (
    <section className="relative z-10 mx-auto flex w-full max-w-[460px] flex-col gap-5 px-4 pb-20">
      {/* Capítulo I */}
      <Tilt3DCard>
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-[1.85rem] p-6"
        >
          <div className="flex items-center gap-2 text-pink-300">
            <BookHeart className="h-4 w-4" />
            <span className="font-serif-italic text-lg">I - Como te amo</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-200">
            a gente ainda não namora, mas o jeito que eu gosto de cuidar de você já é inteiro meu.
            adoro quando você me conta do seu dia, quando confia no papai pra ficar bem e quando
            transforma qualquer conversa simples na melhor parte da minha noite.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
            até o que você ama virou parte de mim — comecei a ouvir{' '}
            <span className="font-medium text-pink-300">LilGiela</span> e{' '}
            <span className="font-medium text-purple-300">“merdas acontecem”</span> só pra sentir
            seu mundo mais perto do meu.
          </p>
        </motion.article>
      </Tilt3DCard>

      {/* Capítulo II */}
      <Tilt3DCard>
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-[1.85rem] p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-pink-300">
              <Sparkles className="h-4 w-4" />
              <span className="font-serif-italic text-lg">II - Sua magnitude</span>
            </div>
            <span className="font-mono-code text-[10px] text-zinc-400">toque nas fotos</span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-zinc-200">
            você é linda de um jeito que chama atenção sem nem tentar. seu cabelo, seu estilo,
            seu rosto e a delicadeza de tudo que você usa têm uma energia só sua — impossível não
            ficar admirando.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {PHOTOS.map((photo) => (
              <motion.button
                key={photo.id}
                type="button"
                layoutId={`chapter-photo-${photo.id}`}
                onClick={() => setSelectedPhoto(photo)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-pink-400/20 bg-[#140b1f]"
              >
                <img
                  src={photo.src}
                  alt="Juju"
                  className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </motion.button>
            ))}
          </div>
        </motion.article>
      </Tilt3DCard>

      {/* Capítulo III */}
      <Tilt3DCard>
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-[1.85rem] p-6"
        >
          <span className="font-serif-italic text-lg text-purple-300">
            III - Nossa distância
          </span>
          <p className="mt-3 text-sm leading-relaxed text-zinc-200">
            São Paulo e Curitiba parecem longe no mapa, mas não chegam nem perto da vontade que eu
            tenho de ir te ver quando for possível.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
            eu ainda vou preparar pra você aquele{' '}
            <span className="font-medium text-pink-300">
              strogonoff com arroz soltinho, batata frita crocante e uma coca-cola bem geladinha
            </span>{' '}
            só pra ver seu sorriso feliz. e quem sabe um dia a gente não realiza o nosso sonho de{' '}
            <span className="font-medium text-purple-300">ir pro Canadá</span> juntos, viver nossa
            vida bem longe e ser felizes de verdade?
          </p>

          <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-xs">
            <span className="text-purple-200">Curitiba</span>
            <motion.span
              animate={{ x: [-4, 4, -4] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-pink-400"
            >
              ── 💗 ──
            </motion.span>
            <span className="text-pink-200">São Paulo</span>
            <span className="text-zinc-500">→</span>
            <span className="text-rose-200">Canadá 🍁</span>
          </div>
        </motion.article>
      </Tilt3DCard>

      {/* Capítulo IV */}
      <Tilt3DCard>
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card pink-glow rounded-[1.85rem] p-6 text-center"
        >
          <span className="font-serif-italic text-xl text-pink-300">
            IV - Em meus braços
          </span>
          <p className="mt-3 text-sm leading-relaxed text-zinc-200">
            meus 1,83m e seus 1,61m têm a medida certinha pra você encaixar no meu abraço e não
            querer mais sair. quando eu chegar aí em SP, me promete esse abraço bem apertado,
            filinha?
          </p>

          <div className="mt-5">
            {!promised ? (
              <motion.button
                type="button"
                onClick={handlePromise}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 px-6 py-3.5 font-display text-sm font-semibold text-white shadow-[0_10px_28px_rgba(236,72,153,0.4)]"
              >
                <MessageCircleHeart className="h-4 w-4" />
                <span>prometo sim, papai 🖤🎀</span>
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-2xl border border-pink-400/40 bg-pink-500/20 px-4 py-3 font-display text-sm font-semibold text-pink-200"
              >
                combinado então, minha filinha ♥ tô contando os dias!
              </motion.div>
            )}
          </div>

          <p className="mt-5 font-mono-code text-[11px] text-zinc-400">
            feito com carinho por Jimi • 2026
          </p>
        </motion.article>
      </Tilt3DCard>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5 backdrop-blur-md"
          >
            <motion.div
              layoutId={`chapter-photo-${selectedPhoto.id}`}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-[380px] overflow-hidden rounded-3xl p-3.5"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Fechar foto"
                className="absolute top-5 right-5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white transition hover:bg-pink-500"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selectedPhoto.src}
                alt="Juju"
                className="max-h-[65vh] w-full rounded-2xl object-cover"
              />
              <p className="px-2 pt-3 pb-1 text-center text-sm text-pink-100">
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
