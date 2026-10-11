import { useEffect, useRef, useState, useCallback } from 'react'
import neonLaunchWhite from '../../images/student-developer-cell-neon-launch-white.png'
import neonRocketImg from '../../images/neon-launch-rocket.png'

export interface StudentDeveloperCellHeroProps {
  className?: string
  height?: number | string
  theme?: 'light' | 'dark'
  onComplete?: () => void
  onStateChange?: (state: AnimationState) => void
  replayable?: boolean
  autoDismissAfterMs?: number
  particleSize?: number
  density?: number
  scatter?: number
  gatherDuration?: number
  stagger?: number
  pointerRepel?: number
  repelRadius?: number
  idleDrift?: number
  glow?: boolean
}

export type AnimationState =
  | 'INTRO'
  | 'ROCKET_LAUNCH'
  | 'RIBBON_SHATTER'
  | 'TEXT_GATHER'
  | 'TEXT_IDLE'

interface Particle {
  x: number
  y: number
  tx: number
  ty: number
  vx: number
  vy: number
  size: number
  baseColor: string
  highlightColor: string
  isDiamond: boolean
  phase: number
  shimmerSpeed: number
}

interface Target {
  x: number
  y: number
  ratioX: number // 0 to 1 across text width for color gradient
}

interface RibbonPoint {
  x: number
  y: number
  progress: number
  width: number
}

// Color palette inspired by "Student Developer Cell_ Neon Launch.png"
// Calibrated for high contrast & vibrance on pure WHITE backgrounds
function getGradientColor(ratio: number): { base: string; highlight: string } {
  if (ratio < 0.33) {
    // "Student" -> Electric Cyan to Bright Aqua
    return {
      base: ratio < 0.16 ? '#0099D6' : '#00AEEF',
      highlight: '#00E5FF',
    }
  } else if (ratio < 0.68) {
    // "Developer" -> Cobalt Blue to Cosmic Royal Violet
    const subRatio = (ratio - 0.33) / 0.35
    if (subRatio < 0.5) {
      return { base: '#2563EB', highlight: '#60A5FA' }
    } else {
      return { base: '#6D28D9', highlight: '#A78BFA' }
    }
  } else {
    // "Cell" -> Vibrant Purple to Hot Neon Fuchsia/Magenta
    const subRatio = (ratio - 0.68) / 0.32
    if (subRatio < 0.5) {
      return { base: '#9333EA', highlight: '#C084FC' }
    } else {
      return { base: '#C026D3', highlight: '#F472B6' }
    }
  }
}

export function StudentDeveloperCellHero({
  className = '',
  height = 360,
  onComplete,
  onStateChange,
  replayable = true,
  autoDismissAfterMs,
}: StudentDeveloperCellHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [replayKey, setReplayKey] = useState(0)

  const handleReplay = useCallback(() => {
    setReplayKey((k) => k + 1)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const launchImg = new Image()
    launchImg.src = neonLaunchWhite
    let imgLoaded = false
    launchImg.onload = () => {
      imgLoaded = true
    }

    const rocketImg = new Image()
    rocketImg.src = neonRocketImg
    let rocketLoaded = false
    rocketImg.onload = () => {
      rocketLoaded = true
    }

    let width = 0
    let heightPx = 0
    let animationId: number

    const mouse = {
      x: -1000,
      y: -1000,
    }

    let particles: Particle[] = []
    let targets: Target[] = []
    const rocketTrailHistory: RibbonPoint[] = []

    const startTime = performance.now()
    let lastNotifiedPhase = ''

    function resize() {
      if (!canvas || !ctx) return
      const rect = canvas.getBoundingClientRect()

      width = rect.width
      heightPx = rect.height

      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = width * dpr
      canvas.height = heightPx * dpr

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      createTextTargets()
    }

    function createTextTargets() {
      const textCanvas = document.createElement('canvas')
      const textCtx = textCanvas.getContext('2d')
      if (!textCtx) return

      textCanvas.width = width
      textCanvas.height = heightPx

      // Font size calibrated for "Student Developer Cell"
      let fontSize = Math.min(width * 0.08, Math.min(heightPx * 0.22, 112))
      if (width < 768) fontSize = Math.min(width * 0.082, 58)
      if (width < 480) fontSize = Math.min(width * 0.088, 38)

      textCtx.clearRect(0, 0, width, heightPx)
      textCtx.fillStyle = '#000000'
      textCtx.textAlign = 'center'
      textCtx.textBaseline = 'middle'
      textCtx.font = `800 ${fontSize}px "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`

      let lines = ['Student Developer Cell']
      if (textCtx.measureText('Student Developer Cell').width > width * 0.88) {
        lines = ['Student Developer', 'Cell']
      }

      const lineHeight = fontSize * 1.08
      const startY = heightPx * 0.58 - ((lines.length - 1) * lineHeight) / 2

      lines.forEach((line, index) => {
        textCtx.fillText(line, width / 2, startY + index * lineHeight)
      })

      const image = textCtx.getImageData(0, 0, width, heightPx)
      targets = []

      // Dense sampling for crystalline particle look matching mockup
      const gap = width < 600 ? 4 : 3
      let minX = width
      let maxX = 0

      for (let y = 0; y < heightPx; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (y * width + x) * 4
          if (image.data[index + 3] > 90) {
            targets.push({ x, y, ratioX: 0 })
            if (x < minX) minX = x
            if (x > maxX) maxX = x
          }
        }
      }

      // Compute horizontal ratio for cyan -> indigo -> magenta gradient
      const spanX = Math.max(1, maxX - minX)
      targets.forEach((t) => {
        t.ratioX = Math.max(0, Math.min(1, (t.x - minX) / spanX))
      })

      particles = []
      const particleCount = Math.min(targets.length, width < 600 ? 1800 : 4200)

      for (let i = 0; i < particleCount; i++) {
        const target = targets[i]
        const colors = getGradientColor(target.ratioX)
        const isDiamond = Math.random() < 0.12 // 12% bright diamond glints

        // Initial scatter starts from rocket trajectory path
        const initAngle = Math.random() * Math.PI * 2
        const initDist = 40 + Math.random() * 180

        particles.push({
          x: width / 2 + Math.cos(initAngle) * initDist,
          y: heightPx * 0.55 + Math.sin(initAngle) * initDist,
          tx: target.x,
          ty: target.y,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          size: isDiamond ? 1.8 + Math.random() * 1.6 : 0.9 + Math.random() * 1.5,
          baseColor: colors.base,
          highlightColor: colors.highlight,
          isDiamond,
          phase: Math.random() * Math.PI * 2,
          shimmerSpeed: 0.003 + Math.random() * 0.005,
        })
      }
    }

    // Rocket curved trajectory landing precisely at apex
    function rocketPosition(progress: number) {
      const startX = width / 2
      const startY = heightPx * 0.94
      const targetY = heightPx * 0.15

      // S-curve organic path matching reference image that smoothly aligns at apex
      const curve = Math.sin(progress * Math.PI * 2) * (width * 0.045) * (1 - progress * 0.4)
      const x = startX + curve
      const y = startY - progress * (startY - targetY)

      return { x, y }
    }

    // Outer framing glass ribbons (as seen looping in the reference image)
    function drawFramingGlassRibbons(time: number) {
      if (!ctx) return
      ctx.save()

      // Top-Left flowing ribbon loop
      const gradTL = ctx.createLinearGradient(0, 0, width * 0.35, heightPx * 0.35)
      gradTL.addColorStop(0, 'rgba(0, 207, 232, 0.45)')
      gradTL.addColorStop(0.5, 'rgba(117, 97, 245, 0.35)')
      gradTL.addColorStop(1, 'rgba(217, 70, 239, 0.3)')

      ctx.strokeStyle = gradTL
      ctx.lineWidth = 14
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(-20, heightPx * 0.15 + Math.sin(time * 0.001) * 10)
      ctx.bezierCurveTo(
        width * 0.08,
        -10 + Math.cos(time * 0.0012) * 8,
        width * 0.22,
        heightPx * 0.25 + Math.sin(time * 0.0009) * 12,
        width * 0.12,
        heightPx * 0.38
      )
      ctx.stroke()

      // Bottom-Right flowing ribbon loop
      const gradBR = ctx.createLinearGradient(width * 0.65, heightPx * 0.65, width, heightPx)
      gradBR.addColorStop(0, 'rgba(0, 207, 232, 0.3)')
      gradBR.addColorStop(0.5, 'rgba(124, 77, 255, 0.4)')
      gradBR.addColorStop(1, 'rgba(217, 70, 239, 0.45)')

      ctx.strokeStyle = gradBR
      ctx.lineWidth = 16
      ctx.beginPath()
      ctx.moveTo(width * 0.85, heightPx * 0.62 + Math.sin(time * 0.0011) * 8)
      ctx.bezierCurveTo(
        width * 0.92,
        heightPx * 0.78,
        width + 10,
        heightPx * 0.85 + Math.cos(time * 0.001) * 10,
        width * 0.82,
        heightPx + 15
      )
      ctx.stroke()

      ctx.restore()
    }

    // 3D Twisted Multi-Strand Rocket Exhaust Ribbon (Directly matching reference image)
    function drawTwistedRocketTrail(time: number, progress: number) {
      if (!ctx || rocketTrailHistory.length < 2) return
      ctx.save()

      // Multi-strand luminous lines twisting together
      const strandColors = [
        { stroke: '#00CFE8', glow: 'rgba(0,207,232,0.6)', width: 4 },
        { stroke: '#25B9F2', glow: 'rgba(37,185,242,0.5)', width: 3.5 },
        { stroke: '#7561F5', glow: 'rgba(117,97,245,0.6)', width: 4 },
        { stroke: '#D946EF', glow: 'rgba(217,70,239,0.7)', width: 3.5 },
      ]

      strandColors.forEach((strand, sIdx) => {
        ctx.save()
        ctx.strokeStyle = strand.stroke
        ctx.lineWidth = strand.width
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.shadowColor = strand.glow
        ctx.shadowBlur = 10
        ctx.globalAlpha = Math.min(1, 0.3 + progress * 0.7)

        ctx.beginPath()
        for (let i = 0; i < rocketTrailHistory.length; i++) {
          const pt = rocketTrailHistory[i]
          const phaseOffset = sIdx * (Math.PI / 2)
          const twist = Math.sin(i * 0.18 + time * 0.006 + phaseOffset) * (8 + (1 - i / rocketTrailHistory.length) * 16)

          const px = pt.x + twist
          const py = pt.y

          if (i === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.stroke()
        ctx.restore()
      })

      ctx.restore()
    }

    // Exact Neon Launch Rocket (Matching mockup from Student Developer Cell_ Neon Launch.png)
    function drawRocket(x: number, y: number, opacity: number) {
      if (!ctx) return
      ctx.save()

      ctx.translate(x, y)
      ctx.globalAlpha = opacity

      if (rocketLoaded) {
        // High-fidelity glowing neon rocket scaled proportionally to expanded canvas
        const rocketScale = Math.max(1, Math.min(1.55, heightPx / 360))
        const rw = 48 * rocketScale
        const rh = 64 * rocketScale
        ctx.save()
        ctx.shadowColor = '#00D9FF'
        ctx.shadowBlur = 20 * rocketScale
        ctx.drawImage(rocketImg, -rw / 2, -rh * 0.72, rw, rh)
        ctx.restore()

        // Energetic thruster flare & dynamic jet flame
        const thrusterGrad = ctx.createRadialGradient(
          0,
          16 * rocketScale,
          0,
          0,
          16 * rocketScale,
          24 * rocketScale
        )
        thrusterGrad.addColorStop(0, '#FFFFFF')
        thrusterGrad.addColorStop(0.35, '#00E5FF')
        thrusterGrad.addColorStop(0.7, '#8B5CF6')
        thrusterGrad.addColorStop(1, 'rgba(217,70,239,0)')

        ctx.beginPath()
        ctx.arc(0, 16 * rocketScale, 24 * rocketScale, 0, Math.PI * 2)
        ctx.fillStyle = thrusterGrad
        ctx.fill()

        ctx.restore()
        return
      }

      // Outer neon aura
      ctx.shadowColor = '#00CFE8'
      ctx.shadowBlur = 18

      // Sleek rocket fuselage gradient (White nose tip to Indigo & Fuchsia rear)
      const fuselageGrad = ctx.createLinearGradient(0, -28, 0, 20)
      fuselageGrad.addColorStop(0, '#FFFFFF')
      fuselageGrad.addColorStop(0.25, '#A8F6FF')
      fuselageGrad.addColorStop(0.65, '#6366F1')
      fuselageGrad.addColorStop(1, '#D946EF')

      // Main fuselage
      ctx.beginPath()
      ctx.moveTo(0, -28)
      ctx.bezierCurveTo(11, -15, 11, 8, 7, 18)
      ctx.lineTo(-7, 18)
      ctx.bezierCurveTo(-11, 8, -11, -15, 0, -28)
      ctx.closePath()

      ctx.fillStyle = fuselageGrad
      ctx.fill()

      // Crisp chrome outline
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 1.8
      ctx.stroke()

      // Cockpit Window (Glowing cyan orb)
      const windowGrad = ctx.createRadialGradient(-1, -6, 0, 0, -6, 6)
      windowGrad.addColorStop(0, '#FFFFFF')
      windowGrad.addColorStop(0.4, '#00D9FF')
      windowGrad.addColorStop(1, '#4F46E5')

      ctx.beginPath()
      ctx.arc(0, -6, 5, 0, Math.PI * 2)
      ctx.fillStyle = windowGrad
      ctx.fill()
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 1
      ctx.stroke()

      // Left aerodynamic fin
      ctx.beginPath()
      ctx.moveTo(-7, 6)
      ctx.lineTo(-17, 19)
      ctx.lineTo(-7, 16)
      ctx.closePath()
      ctx.fillStyle = '#6D28D9'
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'
      ctx.lineWidth = 1
      ctx.stroke()

      // Right aerodynamic fin
      ctx.beginPath()
      ctx.moveTo(7, 6)
      ctx.lineTo(17, 19)
      ctx.lineTo(7, 16)
      ctx.closePath()
      ctx.fillStyle = '#C026D3'
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'
      ctx.lineWidth = 1
      ctx.stroke()

      // Blazing Thruster Plume & Core Glow
      const thrusterGrad = ctx.createRadialGradient(0, 24, 0, 0, 24, 22)
      thrusterGrad.addColorStop(0, '#FFFFFF')
      thrusterGrad.addColorStop(0.3, '#00E5FF')
      thrusterGrad.addColorStop(0.65, '#8B5CF6')
      thrusterGrad.addColorStop(1, 'rgba(217,70,239,0)')

      ctx.beginPath()
      ctx.arc(0, 24, 22, 0, Math.PI * 2)
      ctx.fillStyle = thrusterGrad
      ctx.fill()

      ctx.restore()
    }

    // Render individual crystalline sparkling particle with mouse repulsion
    function drawParticle(p: Particle, time: number) {
      if (!ctx) return
      let x = p.x
      let y = p.y

      // Mouse repulsion
      const dx = x - mouse.x
      const dy = y - mouse.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 110) {
        const force = (1 - dist / 110) * 40
        const angle = Math.atan2(dy, dx)
        x += Math.cos(angle) * force
        y += Math.sin(angle) * force
      }

      ctx.save()

      // Twinkle shimmer calculation
      const shimmer = Math.sin(time * p.shimmerSpeed + p.phase)
      const currentRadius = Math.max(0.6, p.size * (1 + 0.25 * shimmer))

      // Outer glow for vibrance on white background
      ctx.shadowColor = p.highlightColor
      ctx.shadowBlur = p.isDiamond ? 10 : 5

      // Particle body
      ctx.fillStyle = p.isDiamond ? '#FFFFFF' : p.baseColor
      ctx.globalAlpha = p.isDiamond ? 0.95 : 0.85

      ctx.beginPath()
      ctx.arc(x, y, currentRadius, 0, Math.PI * 2)
      ctx.fill()

      // Diamond sparkle cross on select particles (✦ glint from reference image)
      if (p.isDiamond && shimmer > 0.6) {
        ctx.strokeStyle = '#FFFFFF'
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(x - 3.5, y)
        ctx.lineTo(x + 3.5, y)
        ctx.moveTo(x, y - 3.5)
        ctx.lineTo(x, y + 3.5)
        ctx.stroke()
      }

      ctx.restore()
    }

    // Particle physics: scatter -> spring gather -> idle breathing
    function updateParticles(phase: string, progress: number, time: number) {
      particles.forEach((p) => {
        let targetX = p.tx
        let targetY = p.ty

        // Scatter Phase
        if (phase === 'scatter') {
          const centerX = width / 2
          const centerY = heightPx * 0.58
          const dx = p.tx - centerX
          const dy = p.ty - centerY
          const length = Math.sqrt(dx * dx + dy * dy) || 1
          const spread = progress * 140

          targetX += (dx / length) * spread
          targetY += (dy / length) * spread
        }

        // Spring movement to target
        const dx = targetX - p.x
        const dy = targetY - p.y

        p.vx += dx * 0.014
        p.vy += dy * 0.014

        p.vx *= 0.86
        p.vy *= 0.86

        p.x += p.vx
        p.y += p.vy

        // Subtle organic idle breathing once assembled
        if (phase === 'idle') {
          p.x += Math.sin(time * 0.0012 + p.phase) * 0.18
          p.y += Math.cos(time * 0.0015 + p.phase) * 0.15
        }
      })
    }

    function animate(time: number) {
      if (!ctx) return
      // Pure clean white background as requested
      ctx.clearRect(0, 0, width, heightPx)

      const elapsed = time - startTime

      // Timeline Sequence
      let phase: string
      let progress: number

      if (elapsed < 1800) {
        phase = 'rocket'
        progress = elapsed / 1800
      } else if (elapsed < 2400) {
        phase = 'scatter'
        progress = (elapsed - 1800) / 600
      } else if (elapsed < 3900) {
        phase = 'gather'
        progress = (elapsed - 2400) / 1500
      } else {
        phase = 'idle'
        progress = 1
      }

      // Notify parent onStateChange
      if (phase !== lastNotifiedPhase && onStateChange) {
        lastNotifiedPhase = phase
        if (phase === 'rocket') onStateChange('ROCKET_LAUNCH')
        else if (phase === 'scatter') onStateChange('RIBBON_SHATTER')
        else if (phase === 'gather') onStateChange('TEXT_GATHER')
        else if (phase === 'idle') onStateChange('TEXT_IDLE')
      }

      // 1. Draw outer framing glass ribbons during launch phase
      if (phase === 'rocket') {
        drawFramingGlassRibbons(time)
      }

      // 2. Rocket Launch Phase
      if (phase === 'rocket') {
        const eased = 1 - Math.pow(1 - progress, 3)
        const rocket = rocketPosition(eased)

        // Store trail point
        rocketTrailHistory.push({
          x: rocket.x,
          y: rocket.y + 24,
          progress,
          width: 8 + (1 - progress) * 12,
        })
        if (rocketTrailHistory.length > 55) {
          rocketTrailHistory.shift()
        }

        // Draw 3D twisted ribbon exhaust trail
        drawTwistedRocketTrail(time, progress)

        // Draw futuristic vector rocket
        drawRocket(rocket.x, rocket.y, 1)

        // Embers and stardust sparks behind rocket
        for (let i = 0; i < 14; i++) {
          const px = rocket.x + (Math.random() - 0.5) * 22
          const py = rocket.y + 28 + Math.random() * 55
          const colorList = ['#00CFE8', '#25B9F2', '#7561F5', '#D946EF', '#FFFFFF']
          const sparkColor = colorList[Math.floor(Math.random() * colorList.length)]

          ctx.save()
          ctx.fillStyle = sparkColor
          ctx.shadowColor = sparkColor
          ctx.shadowBlur = 8
          ctx.globalAlpha = 0.4 + Math.random() * 0.5
          ctx.beginPath()
          ctx.arc(px, py, 0.8 + Math.random() * 2, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      }

      // 3. Render Master Artwork with Pure White Background (Student Developer Cell Neon Launch)
      if (phase !== 'rocket' && imgLoaded) {
        const imgAspect = launchImg.naturalWidth / launchImg.naturalHeight
        const canvasAspect = width / heightPx
        let drawW = width
        let drawH = heightPx
        let drawX = 0
        let drawY = 0

        if (canvasAspect > imgAspect) {
          drawW = heightPx * imgAspect
          drawX = (width - drawW) / 2
        } else {
          drawH = width / imgAspect
          drawY = (heightPx - drawH) / 2
        }

        const revealProgress = Math.min(1, Math.max(0, (elapsed - 1700) / 600))
        if (revealProgress > 0) {
          ctx.save()
          ctx.globalAlpha = revealProgress
          ctx.drawImage(launchImg, drawX, drawY, drawW, drawH)
          ctx.restore()
        }
      }

      // 4. Live Shimmering Diamond Particles & Interactive Stardust
      if (phase !== 'rocket') {
        updateParticles(phase, progress, time)

        particles.forEach((p) => {
          drawParticle(p, time)
        })
      }

      // Auto-dismiss or complete trigger
      if (autoDismissAfterMs && elapsed > autoDismissAfterMs) {
        onComplete?.()
        return
      }

      animationId = requestAnimationFrame(animate)
    }

    function mouseMove(event: PointerEvent) {
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
    }

    // Initialize
    resize()
    window.addEventListener('resize', resize)
    canvas.addEventListener('pointermove', mouseMove)
    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', mouseMove)
    }
  }, [replayKey, onComplete, onStateChange, autoDismissAfterMs])

  return (
    <div
      className={className}
      style={{
        width: '100%',
        height: typeof height === 'number' ? `${height}px` : height,
        position: 'relative',
        overflow: 'hidden',
        background: '#FFFFFF', // Pure clean white canvas background
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />

      {replayable && (
        <button
          onClick={handleReplay}
          className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 rounded-full border border-ink/20 bg-white/90 px-3 py-1 text-[10px] font-mono font-bold text-ink backdrop-blur-md hover:bg-white hover:border-ink hover:scale-105 active:scale-95 transition-all shadow-sm"
          title="Replay Rocket Animation"
        >
          <span className="text-[11px]">↺</span>
          <span>Replay</span>
        </button>
      )}
    </div>
  )
}

export default StudentDeveloperCellHero

