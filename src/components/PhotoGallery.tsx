import { useState } from 'react'
import { Camera, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

interface PhotoItem {
  id: string
  src: string
  title: string
  caption: string
  tag: string
  tilt: string
}

const PHOTOS: PhotoItem[] = [
  {
    id: 'selfie',
    src: 'photos/juju-selfie.png',
    title: 'essa carinha linda',
    caption: 'impossível olhar pra você e não querer cuidar de cada detalhe, filinha.',
    tag: 'cute core 🎀',
    tilt: '-rotate-2',
  },
  {
    id: 'kuromi',
    src: 'photos/kuromi-hoodie.jpg',
    title: 'estilo absurdo',
    caption: 'moletom da Sanrio, unhas perfeitas e esse cabelo que eu sou apaixonado.',
    tag: 'aesthetic 🖤',
    tilt: 'rotate-2',
  },
  {
    id: 'crocs',
    src: 'photos/crocs-sanrio.png',
    title: 'os crocs da Kuromi & Melody',
    caption: 'até nos mínimos detalhes você consegue ser a mais estilosa possível.',
    tag: 'sanrio vibe ✨',
    tilt: '-rotate-1',
  },
  {
    id: 'hair',
    src: 'photos/hair-jm.jpg',
    title: 'seu cabelo lindo',
    caption: 'toda vez que vejo seu cabelo e seu jeitinho dá vontade de estar aí do seu lado.',
    tag: 'meu xodó 💜',
    tilt: 'rotate-2',
  },
  {
    id: 'couple',
    src: 'photos/couple-hug.png',
    title: 'a gente assim em SP',
    caption: 'quando eu for te ver, esse abraço aqui vai durar horas.',
    tag: 'juntos ♥',
    tilt: '-rotate-2',
  },
]

export function PhotoGallery() {
  const [selected, setSelected] = useState<PhotoItem | null>(null)

  return (
    <section className="relative z-10 mx-auto max-w-5xl px-5 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <div className="mb-2 inline-flex items-center gap-2 font-mono-code text-xs tracking-widest text-pink-300/80 uppercase">
            <Camera className="h-3.5 w-3.5 text-pink-400" />
            <span>mural da filinha</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            seu estilo é <span className="text-pink-400">muito lindo</span>
          </h2>
        </div>
        <p className="text-xs text-zinc-400">toque em qualquer foto para ampliar ✨</p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTOS.map((photo, index) => (
          <motion.button
            key={photo.id}
            type="button"
            layoutId={`card-${photo.id}`}
            onClick={() => setSelected(photo)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`glass-card group relative cursor-pointer overflow-hidden rounded-3xl p-3 text-left transition-shadow hover:pink-glow ${photo.tilt}`}
          >
            <div className="relative overflow-hidden rounded-2xl bg-[#150d1e]">
              <img
                src={photo.src}
                alt={photo.title}
                className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono-code text-[11px] text-pink-200 backdrop-blur-md">
                {photo.tag}
              </span>
            </div>

            <div className="px-2 pt-3 pb-1">
              <h3 className="font-display text-base font-semibold text-white">{photo.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-300">
                {photo.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-md"
          >
            <motion.div
              layoutId={`card-${selected.id}`}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-md overflow-hidden rounded-3xl p-4"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar foto"
                className="absolute top-6 right-6 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white transition hover:bg-pink-500"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[65vh] w-full rounded-2xl object-cover"
              />

              <div className="px-2 pt-4 pb-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-pink-400" />
                  <h3 className="font-display text-xl font-bold text-white">{selected.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{selected.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
