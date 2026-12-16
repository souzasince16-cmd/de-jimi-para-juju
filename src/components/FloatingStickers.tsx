import { motion } from 'motion/react'

const PARTICLES = [
  { id: 1, x: '6%', y: '14%', delay: 0, duration: 7, size: 18, type: 'heart' },
  { id: 2, x: '91%', y: '18%', delay: 1.2, duration: 8.5, size: 22, type: 'sparkle' },
  { id: 3, x: '12%', y: '48%', delay: 0.6, duration: 9, size: 16, type: 'bow' },
  { id: 4, x: '86%', y: '56%', delay: 2.1, duration: 7.5, size: 20, type: 'heart' },
  { id: 5, x: '22%', y: '78%', delay: 1.5, duration: 8, size: 14, type: 'sparkle' },
  { id: 6, x: '78%', y: '84%', delay: 0.4, duration: 9.5, size: 18, type: 'bow' },
  { id: 7, x: '48%', y: '10%', delay: 2.8, duration: 10, size: 15, type: 'sparkle' },
] as const

export function KuromiHeartIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 10L6 3L13 7.5C14.6 7.1 16.3 7 18 7C19.7 7 21.4 7.1 23 7.5L30 3L27 10C29.5 12.2 31 15.2 31 18.6C31 25.5 23.5 30.2 18 33C12.5 30.2 5 25.5 5 18.6C5 15.2 6.5 12.2 9 10Z"
        fill="url(#kuromiGrad)"
        stroke="#fbcfe8"
        strokeWidth="1.4"
      />
      <circle cx="14" cy="18" r="1.7" fill="#09060d" />
      <circle cx="22" cy="18" r="1.7" fill="#09060d" />
      <path d="M16 21.5C17.2 22.5 18.8 22.5 20 21.5" stroke="#09060d" strokeWidth="1.4" strokeLinecap="round" />
      <defs>
        <linearGradient id="kuromiGrad" x1="5" y1="3" x2="31" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff7ac6" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function RibbonBowIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14.2 11.2C10.5 6.8 4.2 4.5 2.5 8.2C1 11.4 4.5 15.5 13.8 12.8M17.8 11.2C21.5 6.8 27.8 4.5 29.5 8.2C31 11.4 27.5 15.5 18.2 12.8"
        fill="#ff85c8"
        fillOpacity="0.85"
        stroke="#fce7f3"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M13.5 13L9.5 21M18.5 13L22.5 21" stroke="#f9a8d4" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="11.8" r="2.6" fill="#f472b6" stroke="#fdf2f8" strokeWidth="1.2" />
    </svg>
  )
}

export function FloatingStickers() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          style={{ left: p.x, top: p.y }}
          className="absolute opacity-45"
          animate={{
            y: [0, -18, 0, 12, 0],
            rotate: [-6, 8, -4, 6, -6],
            scale: [1, 1.08, 0.96, 1.04, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.type === 'heart' && (
            <span style={{ fontSize: p.size }} className="text-pink-400 drop-shadow-[0_0_12px_rgba(244,114,182,0.7)]">
              ♥
            </span>
          )}
          {p.type === 'sparkle' && (
            <span style={{ fontSize: p.size }} className="text-purple-300 drop-shadow-[0_0_12px_rgba(192,132,252,0.8)]">
              ✦
            </span>
          )}
          {p.type === 'bow' && <RibbonBowIcon className="w-6 h-6 drop-shadow-[0_0_10px_rgba(244,114,182,0.5)]" />}
        </motion.div>
      ))}
    </div>
  )
}
