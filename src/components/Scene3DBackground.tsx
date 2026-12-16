import { useEffect, useRef } from 'react'

interface Star3D {
  x: number
  y: number
  z: number
  size: number
  hue: string
}

export function Scene3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const count = width < 640 ? 48 : 80
    const stars: Star3D[] = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 1400,
      z: Math.random() * 1000 + 100,
      size: Math.random() * 2.2 + 0.8,
      hue: i % 3 === 0 ? '#f472b6' : i % 3 === 1 ? '#c084fc' : '#fce7f3',
    }))

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      const cx = width / 2
      const cy = height / 2

      for (const s of stars) {
        s.z -= 1.6
        if (s.z <= 20) {
          s.z = 1100
          s.x = (Math.random() - 0.5) * 1400
          s.y = (Math.random() - 0.5) * 1400
        }

        const k = 320 / s.z
        const px = cx + s.x * k
        const py = cy + s.y * k

        if (px < -20 || px > width + 20 || py < -20 || py > height + 20) continue

        const alpha = Math.min(1, (1100 - s.z) / 700) * 0.75
        const radius = Math.max(0.6, s.size * k * 1.1)

        ctx.beginPath()
        ctx.arc(px, py, radius, 0, Math.PI * 2)
        ctx.fillStyle = s.hue
        ctx.globalAlpha = alpha
        ctx.shadowColor = s.hue
        ctx.shadowBlur = 10
        ctx.fill()
      }

      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
      aria-hidden="true"
    />
  )
}
