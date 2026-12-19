"use client";
import { useEffect, useRef, useState, useCallback } from 'react'
import { StudentDeveloperCellHero } from './StudentDeveloperCellHero'

export interface ParticleTextProps {
  text: string
  particleSize?: number
  density?: number
  color?: string
  highlightColor?: string
  scatter?: number
  gatherDuration?: number
  stagger?: number
  pointerRepel?: number
  repelRadius?: number
  idleDrift?: number
  trigger?: 'mount' | 'visible' | 'hover'
  fontSize?: string | number
  fontWeight?: number | string
  fontFamily?: string
  glow?: boolean
  className?: string
  rocketLaunch?: boolean
  onComplete?: () => void
}

interface Particle {
  x: number
  y: number
  originX: number
  originY: number
  targetX: number
  targetY: number
  color: string
  delay: number
  phase: number
}

function BaseParticleText({
  text,
  particleSize = 2.8,
  density = 3,
  color = '#000000',
  highlightColor = '#6663FD',
  scatter = 90,
  gatherDuration = 1200,
  stagger = 240,
  pointerRepel = 40,
  repelRadius = 110,
  idleDrift = 0.6,
  trigger = 'mount',
  fontSize = 'clamp(2rem, 5vw, 3.6rem)',
  fontWeight = 900,
  fontFamily = 'Montserrat, Inter, system-ui, sans-serif',
  glow = false,
  className = '',
  onComplete,
}: Omit<ParticleTextProps, 'rocketLaunch'>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationFrameRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: -9999, y: -9999, active: false })
  const [isReady, setIsReady] = useState(false)
  const completedRef = useRef(false)

  // Resolve CSS clamp / rem / px font sizes to a numeric pixel value
  const resolveFontSizeInPx = useCallback((val: string | number, containerWidth: number) => {
    if (typeof val === 'number') return val
    if (val.includes('clamp')) {
      const match = val.match(/clamp\(([^,]+),\s*([^,]+),\s*([^)]+)\)/)
      if (match) {
        const parseUnit = (u: string) => {
          u = u.trim()
          if (u.endsWith('rem')) return parseFloat(u) * 16
          if (u.endsWith('vw')) return (parseFloat(u) / 100) * (window.innerWidth || containerWidth)
          if (u.endsWith('px')) return parseFloat(u)
          return parseFloat(u)
        }
        const min = parseUnit(match[1])
        const preferred = parseUnit(match[2])
        const max = parseUnit(match[3])
        return Math.max(min, Math.min(preferred, max))
      }
    }
    if (val.endsWith('rem')) return parseFloat(val) * 16
    if (val.endsWith('px')) return parseFloat(val)
    if (val.endsWith('vw')) return (parseFloat(val) / 100) * (window.innerWidth || containerWidth)
    const parsed = parseFloat(val)
    return isNaN(parsed) ? 44 : parsed
  }, [])

  // Sample particle positions using an off-screen 1:1 canvas (immune to Windows fractional DPI bugs)
  const sampleParticles = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const width = Math.floor(container.clientWidth || 800)
    const height = Math.floor(container.clientHeight || 220)
    if (width <= 0 || height <= 0) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    // Set visible canvas dimensions
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    // Create 1:1 off-screen canvas for glyph rasterization
    const offscreen = document.createElement('canvas')
    offscreen.width = width
    offscreen.height = height
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true })
    if (!offCtx) return

    const resolvedFontFamily =
      !fontFamily || fontFamily === 'inherit'
        ? 'Montserrat, Inter, system-ui, sans-serif'
        : fontFamily

    // Determine lines: split if \n, or if screen is narrow (<580px) split "Student Developer Cell"
    let lines = text.split('\n')
    if (lines.length === 1 && width < 580 && text.includes(' ')) {
      const words = text.split(' ')
      if (words.length >= 3) {
        lines = [words[0], words.slice(1).join(' ')]
      }
    }

    let calculatedFontSize = resolveFontSizeInPx(fontSize, width)
    offCtx.font = `${fontWeight} ${calculatedFontSize}px ${resolvedFontFamily}`

    // Ensure all lines fit horizontally inside 92% of container width
    const widestLine = Math.max(...lines.map((l) => offCtx.measureText(l).width))
    if (widestLine > width * 0.92) {
      calculatedFontSize *= (width * 0.92) / widestLine
    }

    // Ensure lines fit vertically inside 85% of container height
    const totalBlockHeight = lines.length * calculatedFontSize * 1.18
    if (totalBlockHeight > height * 0.85) {
      calculatedFontSize *= (height * 0.85) / totalBlockHeight
    }

    calculatedFontSize = Math.max(18, Math.floor(calculatedFontSize))
    offCtx.font = `${fontWeight} ${calculatedFontSize}px ${resolvedFontFamily}`
    offCtx.textAlign = 'center'
    offCtx.textBaseline = 'middle'
    offCtx.fillStyle = '#000000'

    const lineHeight = calculatedFontSize * 1.18
    const startY = height / 2 - ((lines.length - 1) * lineHeight) / 2

    lines.forEach((line, index) => {
      offCtx.fillText(line, width / 2, startY + index * lineHeight)
    })

    // Sample pixels in 1:1 coordinate space
    const imgData = offCtx.getImageData(0, 0, width, height)
    const data = imgData.data
    const particles: Particle[] = []
    const sampleStep = Math.max(2, Math.floor(density))

    for (let py = 0; py < height; py += sampleStep) {
      for (let px = 0; px < width; px += sampleStep) {
        const index = (py * width + px) * 4
        const alpha = data[index + 3]

        if (alpha > 90) {
          const targetX = px
          const targetY = py

          // Stagger based on radial distance from center
          const normDist = Math.hypot(targetX - width / 2, targetY - height / 2) / (width / 2)
          const delay = normDist * stagger + Math.random() * (stagger * 0.3)

          // Initial scattered position constrained safely within canvas bounds
          const angle = Math.random() * Math.PI * 2
          const maxDist = Math.min(scatter, Math.min(width, height) * 0.4)
          const dist = (Math.random() * 0.7 + 0.3) * maxDist

          const originX = Math.max(8, Math.min(width - 8, targetX + Math.cos(angle) * dist))
          const originY = Math.max(8, Math.min(height - 8, targetY + Math.sin(angle) * dist))

          // Color selection: bold primary with peri / pink highlights
          const rand = Math.random()
          let pColor = color
          if (rand < 0.22) {
            pColor = highlightColor
          } else if (rand < 0.32) {
            pColor = '#FE98F4'
          }

          particles.push({
            x: originX,
            y: originY,
            originX,
            originY,
            targetX,
            targetY,
            color: pColor,
            delay,
            phase: Math.random() * Math.PI * 2,
          })
        }
      }
    }

    particlesRef.current = particles
    startTimeRef.current = performance.now()
    completedRef.current = false
    setIsReady(true)
  }, [
    text,
    density,
    fontSize,
    fontWeight,
    fontFamily,
    color,
    highlightColor,
    scatter,
    stagger,
    resolveFontSizeInPx,
  ])

  // Mouse / Pointer handlers
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    mouseRef.current.active = false
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current
    if (!canvas || !e.touches[0]) return
    const rect = canvas.getBoundingClientRect()
    mouseRef.current = {
      x: e.touches[0].clientX - rect.left,
      y: e.touches[0].clientY - rect.top,
      active: true,
    }
  }, [])

  const handleTouchEnd = useCallback(() => {
    mouseRef.current.active = false
  }, [])

  // Animation Frame Loop
  useEffect(() => {
    if (!isReady) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let isRunning = true

    const animate = (now: number) => {
      if (!isRunning) return
      const elapsed = now - startTimeRef.current
      const width = canvas.width / dpr
      const height = canvas.height / dpr

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, width, height)

      if (glow) {
        ctx.shadowBlur = 6
        ctx.shadowColor = highlightColor
      }

      let allGathered = true
      const mouse = mouseRef.current
      const particles = particlesRef.current
      const pLen = particles.length

      for (let i = 0; i < pLen; i++) {
        const p = particles[i]
        const pElapsed = elapsed - p.delay

        let t = 0
        if (pElapsed > 0) {
          t = Math.min(1, pElapsed / gatherDuration)
        }
        if (t < 1) allGathered = false

        // Ease out cubic
        const ease = 1 - Math.pow(1 - t, 3)

        // Interpolate coordinates
        let currentTargetX = p.originX + (p.targetX - p.originX) * ease
        let currentTargetY = p.originY + (p.targetY - p.originY) * ease

        // Idle floating drift once gathered
        if (t >= 0.95 && idleDrift > 0) {
          const driftTime = now / 1000 + p.phase
          currentTargetX += Math.sin(driftTime * 1.4) * idleDrift
          currentTargetY += Math.cos(driftTime * 1.6) * idleDrift
        }

        // Pointer repel physics
        if (mouse.active) {
          const dx = currentTargetX - mouse.x
          const dy = currentTargetY - mouse.y
          const dist = Math.hypot(dx, dy)

          if (dist < repelRadius && dist > 0) {
            const force = (1 - dist / repelRadius) * pointerRepel
            const angle = Math.atan2(dy, dx)
            currentTargetX += Math.cos(angle) * force
            currentTargetY += Math.sin(angle) * force
          }
        }

        p.x = currentTargetX
        p.y = currentTargetY

        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, particleSize, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()

      if (allGathered && !completedRef.current && elapsed > gatherDuration + stagger) {
        completedRef.current = true
        onComplete?.()
      }

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      isRunning = false
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [
    isReady,
    gatherDuration,
    stagger,
    particleSize,
    pointerRepel,
    repelRadius,
    idleDrift,
    glow,
    highlightColor,
    onComplete,
  ])

  // Setup with font readiness check & ResizeObserver
  useEffect(() => {
    if (trigger === 'mount') {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          sampleParticles()
        })
      } else {
        window.requestAnimationFrame(() => sampleParticles())
      }
    }

    const container = containerRef.current
    if (!container) return

    const observer = new ResizeObserver(() => {
      sampleParticles()
    })
    observer.observe(container)

    return () => {
      observer.disconnect()
    }
  }, [trigger, sampleParticles])

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative h-full w-full select-none overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}

export function ParticleText({ rocketLaunch = false, ...props }: ParticleTextProps) {
  if (rocketLaunch) {
    return (
      <StudentDeveloperCellHero
        className={props.className}
        particleSize={props.particleSize}
        density={props.density}
        scatter={props.scatter}
        gatherDuration={props.gatherDuration}
        stagger={props.stagger}
        pointerRepel={props.pointerRepel}
        repelRadius={props.repelRadius}
        idleDrift={props.idleDrift}
        glow={props.glow}
        onComplete={props.onComplete}
      />
    )
  }

  return <BaseParticleText {...props} />
}

export { StudentDeveloperCellHero } from './StudentDeveloperCellHero'
export default ParticleText
