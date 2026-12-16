import { type ReactNode, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

interface Tilt3DCardProps {
  children: ReactNode
  className?: string
}

export function Tilt3DCard({ children, className = '' }: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 220, damping: 24 })
  const springY = useSpring(y, { stiffness: 220, damping: 24 })

  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8])

  const handleMove = (clientX: number, clientY: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (clientX - rect.left) / rect.width - 0.5
    const py = (clientY - rect.top) / rect.height - 0.5
    x.set(px)
    y.set(py)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div style={{ perspective: 1000 }} className="w-full">
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onMouseLeave={reset}
        onTouchMove={(e) => {
          const touch = e.touches[0]
          if (touch) handleMove(touch.clientX, touch.clientY)
        }}
        onTouchEnd={reset}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  )
}

export function CrystalHeart3D({ className = '' }: { className?: string }) {
  return (
    <div style={{ perspective: 600 }} className={`pointer-events-none select-none ${className}`}>
      <motion.div
        animate={{
          rotateY: [0, 360],
          y: [-5, 5, -5],
        }}
        transition={{
          rotateY: { duration: 7, repeat: Infinity, ease: 'linear' },
          y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative flex h-12 w-12 items-center justify-center"
      >
        <svg viewBox="0 0 48 48" className="h-12 w-12 drop-shadow-[0_0_18px_rgba(244,114,182,0.75)]">
          <defs>
            <linearGradient id="crystal3d" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="45%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#9333ea" />
            </linearGradient>
          </defs>
          <path
            d="M24 41C24 41 7 30.2 7 17.5C7 11.7 11.5 7 17 7C20.3 7 22.8 8.7 24 10.8C25.2 8.7 27.7 7 31 7C36.5 7 41 11.7 41 17.5C41 30.2 24 41 24 41Z"
            fill="url(#crystal3d)"
            stroke="#fdf2f8"
            strokeWidth="1.5"
          />
          <path
            d="M14 14C15.5 11.5 18 10.5 20.5 11"
            stroke="#ffffff"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  )
}
