"use client";
import { useState, useRef, MouseEvent, ReactNode } from 'react'
import clsx from 'clsx'
import { Sparkles, Terminal, Trophy, GitBranch, Mic, Code2 } from 'lucide-react'
import { BorderBeam } from '../ui/BorderBeam'

export type EventEffectType =
  | 'inauguration' // Ceremonial gold & violet radiance (Event 1)
  | 'skill-issues' // Cyber glitch & CRT scanlines (Event 2)
  | 'dsa-dusted'   // 3D holographic tilt & algorithm graph (Event 3)
  | 'dsa-challenge'// Racing neon border beam & live contest sweep (Event 4)
  | 'how-to-pitch' // Theatrical stage spotlight beam (Event 5)
  | 'git-deploy'   // Terminal HUD & commit wireframe (Event 6)

interface EventImageEffectProps {
  type: EventEffectType
  imageSrc: string
  alt: string
  aspectRatio?: '4/3' | '16/9' | 'square' | 'video'
  className?: string
  badgeLabel?: string
  children?: ReactNode
  onClick?: () => void
}

/**
 * React Bits & Magic UI inspired Event Image Effects:
 * Provides a unique, interactive visual effect tailored to each of the 6 events.
 */
export function EventImageEffect({
  type,
  imageSrc,
  alt,
  aspectRatio = '4/3',
  className = '',
  badgeLabel,
  children,
  onClick,
}: EventImageEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState<{ x: number; y: number; pctX: number; pctY: number }>({
    x: 0,
    y: 0,
    pctX: 50,
    pctY: 50,
  })
  const [isHovered, setIsHovered] = useState(false)
  const [tiltStyle, setTiltStyle] = useState<string>('')

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const pctX = (x / rect.width) * 100
    const pctY = (y / rect.height) * 100

    setCoords({ x, y, pctX, pctY })

    // Specific 3D tilt calculation for DSA Dusted
    if (type === 'dsa-dusted') {
      const midX = rect.width / 2
      const midY = rect.height / 2
      const rotX = ((y - midY) / midY) * -12
      const rotY = ((x - midX) / midX) * 12
      setTiltStyle(
        `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.04, 1.04, 1.04)`
      )
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    if (type === 'dsa-dusted') {
      setTiltStyle('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
    }
  }

  const aspectClass = {
    '4/3': 'aspect-[4/3]',
    '16/9': 'aspect-[16/9]',
    video: 'aspect-video',
    square: 'aspect-square',
  }[aspectRatio]

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: type === 'dsa-dusted' ? tiltStyle : undefined,
        transition: type === 'dsa-dusted' ? 'transform 0.18s ease-out' : undefined,
      }}
      className={clsx(
        'group relative overflow-hidden rounded-2xl border-2 border-ink bg-ink transition-all duration-300 shadow-hard-soft hover:shadow-hard select-none',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* ───────────────────────────────────────────────────────────────────
          1. Base Image with Smooth Scale
      ─────────────────────────────────────────────────────────────────── */}
      <div className={clsx('relative w-full overflow-hidden', aspectClass)}>
        <img
          src={imageSrc}
          alt={alt}
          loading="lazy"
          className={clsx(
            'h-full w-full object-cover transition-all duration-500 will-change-transform group-hover:scale-105'
          )}
        />

        {/* ─────────────────────────────────────────────────────────────────
            EFFECT 1: INAUGURATION — Ceremonial Gold & Purple Royal Radiance
        ───────────────────────────────────────────────────────────────── */}
        {type === 'inauguration' && (
          <>
            {/* Ambient gold/violet vignette */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: isHovered ? 0.85 : 0.25,
                background: `radial-gradient(circle at ${coords.pctX}% ${coords.pctY}%, rgba(254, 152, 244, 0.4) 0%, rgba(111, 33, 173, 0.5) 45%, transparent 75%)`,
              }}
            />
            {/* Shimmer sweep */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  'linear-gradient(135deg, transparent 40%, rgba(255, 255, 255, 0.35) 50%, transparent 60%)',
              }}
            />
            {badgeLabel && (
              <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-ink bg-pink px-2.5 py-0.5 shadow-[1px_1px_0px_#000]">
                <Sparkles size={11} className="text-ink" />
                <span className="pixel text-[8px] font-bold text-ink">{badgeLabel}</span>
              </div>
            )}
          </>
        )}

        {/* ─────────────────────────────────────────────────────────────────
            EFFECT 2: SKILL ISSUES — Cyber Glitch Pulse
        ───────────────────────────────────────────────────────────────── */}
        {type === 'skill-issues' && (
          <>
            {/* Matrix HUD Badge */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
              <span className="inline-flex items-center gap-1 rounded bg-black/85 px-2 py-0.5 font-mono text-[9px] font-bold text-lime border border-lime/30 backdrop-blur-sm">
                <Code2 size={11} className="text-lime" />
                <span>DEBUGGING // 09:15</span>
              </span>
              <span className="pixel text-[7px] text-pink bg-black/80 px-1.5 py-0.5 rounded border border-pink/30">
                ACTIVE
              </span>
            </div>
          </>
        )}

        {/* ─────────────────────────────────────────────────────────────────
            EFFECT 3: DSA DUSTED — Holographic Parallax Glare & Algorithm Sheen
        ───────────────────────────────────────────────────────────────── */}
        {type === 'dsa-dusted' && (
          <>
            {/* Holographic Specular Glare */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: isHovered ? 0.6 : 0,
                background: `radial-gradient(circle 350px at ${coords.pctX}% ${coords.pctY}%, rgba(0, 210, 255, 0.45) 0%, rgba(142, 45, 226, 0.25) 50%, transparent 75%)`,
              }}
            />
            {/* Algorithm pattern hint */}
            <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full border border-ink bg-lime px-2.5 py-0.5 shadow-[1px_1px_0px_#000]">
              <span className="pixel text-[8px] font-bold text-ink">1,000+ LC</span>
            </div>
          </>
        )}

        {/* ─────────────────────────────────────────────────────────────────
            EFFECT 4: DSA CHALLENGE — Racing Border Beam & Contest Sweep
        ───────────────────────────────────────────────────────────────── */}
        {type === 'dsa-challenge' && (
          <>
            <BorderBeam size={180} duration={8} colorFrom="#00D2FF" colorTo="#CFFF5E" />
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: isHovered ? 0.4 : 0.1,
                background:
                  'linear-gradient(to top, rgba(0, 210, 255, 0.3) 0%, transparent 60%)',
              }}
            />
            <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full border border-ink bg-[#FE98F4] px-2.5 py-0.5 shadow-[1px_1px_0px_#000]">
              <Trophy size={11} className="text-ink" />
              <span className="pixel text-[8px] font-bold text-ink">LEADERBOARD</span>
            </div>
          </>
        )}

        {/* ─────────────────────────────────────────────────────────────────
            EFFECT 5: HOW TO PITCH — Theatrical Stage Spotlight Beam
        ───────────────────────────────────────────────────────────────── */}
        {type === 'how-to-pitch' && (
          <>
            {/* Darkened ambient stage vignette */}
            <div className="pointer-events-none absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors duration-300" />
            {/* Spotlight Beam following cursor */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: isHovered ? 1 : 0.3,
                background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.4) 0%, rgba(174, 173, 255, 0.25) 40%, transparent 70%)`,
              }}
            />
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 px-2.5 py-1 text-cream backdrop-blur-md">
              <Mic size={11} className="text-pink" />
              <span className="font-mono text-[9px] font-bold text-[#AEADFF]">STAGE PITCH</span>
            </div>
          </>
        )}

        {/* ─────────────────────────────────────────────────────────────────
            EFFECT 6: GIT & DEPLOYMENT — Terminal Wireframe & Git Tree HUD
        ───────────────────────────────────────────────────────────────── */}
        {type === 'git-deploy' && (
          <>
            {/* Developer grid overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(207, 255, 94, 0.5) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            />
            {/* Git commit tag overlay on hover */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-lg border border-ink bg-ink px-2.5 py-1 text-lime shadow-[1px_1px_0px_#CFFF5E]">
              <GitBranch size={12} className="text-lime" />
              <span className="font-mono text-[9px] font-bold">git push origin main</span>
            </div>
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="flex items-center gap-1 rounded bg-black/85 px-2 py-0.5 font-mono text-[8px] text-lime border border-lime/30">
                <Terminal size={10} />
                <span>BUILD // 200 OK</span>
              </span>
            </div>
          </>
        )}

        {/* Custom children overlay if provided */}
        {children}
      </div>
    </div>
  )
}
export default EventImageEffect
