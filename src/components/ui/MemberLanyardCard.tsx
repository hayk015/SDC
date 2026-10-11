"use client";
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { TeamMember } from '../../data/teamData'
import Lanyard from './Lanyard'
import { useLanyardSlot, useActiveRow } from '../../context/LanyardScheduler'
const sdcLogoUrl = '/images/logo.png'

function hexToRgba(hex: string, alpha: number = 1): string {
  if (!hex) return `rgba(0,0,0,${alpha})`
  let h = hex.replace('#', '')
  if (h.length === 3) {
    h = h.split('').map((c) => c + c).join('')
  }
  const int = parseInt(h.slice(0, 6), 16) || 0
  const r = (int >> 16) & 255
  const g = (int >> 8) & 255
  const b = int & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

// ─── Division → accent colour ────────────────────────────────────────────────
const DIVISION_COLORS: Record<string, { bg: string; text: string; accent: string }> = {
  'Staff Advisors':               { bg: '#6F21AD', text: '#FFFFFF', accent: '#BA10C0' },
  'Chief Architects':             { bg: '#09090B', text: '#CFFF5E', accent: '#CFFF5E' },
  'Executive Directors':          { bg: '#00D2FF', text: '#09090B', accent: '#09090B' },
  'Associate Directors':          { bg: '#3633CE', text: '#FFFFFF', accent: '#AEADFF' },
  'Treasurers':                   { bg: '#CFFF5E', text: '#09090B', accent: '#09090B' },
  'External Affairs Lead':        { bg: '#BA10C0', text: '#FFFFFF', accent: '#FFB5F8' },
  'Heads of Technical Management':{ bg: '#09090B', text: '#00D2FF', accent: '#00D2FF' },
  'Technical Consultants':        { bg: '#1E293B', text: '#00D2FF', accent: '#00D2FF' },
  'Head of Public Relations':     { bg: '#FFB5F8', text: '#09090B', accent: '#BA10C0' },
  'The Public Relations Team':    { bg: '#FFB5F8', text: '#09090B', accent: '#BA10C0' },
  'Head of Design':               { bg: '#FE98F4', text: '#09090B', accent: '#6F21AD' },
  'Designers':                    { bg: '#FE98F4', text: '#09090B', accent: '#6F21AD' },
  'Head of Program Management':   { bg: '#ABDAFC', text: '#09090B', accent: '#3633CE' },
  'The Program Managers':         { bg: '#ABDAFC', text: '#09090B', accent: '#3633CE' },
}
const DEFAULT_COLORS = { bg: '#09090B', text: '#CFFF5E', accent: '#CFFF5E' }
function getColors(div: string) { return DIVISION_COLORS[div] || DEFAULT_COLORS }

// ─── Strap colour per division ───────────────────────────────────────────────
const STRAP_COLORS: Record<string, string> = {
  'Staff Advisors': '#6F21AD',
  'Chief Architects': '#09090B',
  'Executive Directors': '#0891B2',
  'Associate Directors': '#3633CE',
  'Treasurers': '#65A30D',
  'External Affairs Lead': '#BA10C0',
  'Heads of Technical Management': '#09090B',
  'Technical Consultants': '#1E293B',
  'Head of Public Relations': '#DB2777',
  'The Public Relations Team': '#DB2777',
  'Head of Design': '#A21CAF',
  'Designers': '#A21CAF',
  'Head of Program Management': '#2563EB',
  'The Program Managers': '#2563EB',
}

// ─── Canvas ID card renderer ─────────────────────────────────────────────────
function drawMemberCard(
  canvas: HTMLCanvasElement,
  member: TeamMember,
  avatarImg: HTMLImageElement | null,
  logoImg: HTMLImageElement | null,
  side: 'front' | 'back'
): string {
  const W = 400, H = 560
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  const colors = getColors(member.division)

  ctx.fillStyle = '#F5F0E8'
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = colors.bg
  ctx.fillRect(0, 0, W, 12)

  if (side === 'front') {
    const photoH = 420
    if (avatarImg) {
      ctx.save()
      ctx.beginPath()
      ctx.rect(0, 0, W, photoH)
      ctx.clip()
      const scale = Math.max(W / avatarImg.width, photoH / avatarImg.height)
      const sw = avatarImg.width * scale, sh = avatarImg.height * scale
      ctx.drawImage(avatarImg, (W - sw) / 2, (photoH - sh) / 2 - sh * 0.05, sw, sh)
      ctx.restore()
      const grad = ctx.createLinearGradient(0, photoH - 80, 0, photoH)
      grad.addColorStop(0, 'rgba(245,240,232,0)')
      grad.addColorStop(1, '#F5F0E8')
      ctx.fillStyle = grad
      ctx.fillRect(0, photoH - 80, W, 80)
    } else {
      ctx.fillStyle = '#E2E8F0'
      ctx.fillRect(0, 0, W, photoH)
    }

    if (logoImg) ctx.drawImage(logoImg, 20, 24, 32, 32)
    ctx.fillStyle = 'rgba(245, 240, 232, 0.9)'
    roundRect(ctx, 60, 24, 250, 32, 16); ctx.fill()
    ctx.fillStyle = '#09090B'
    ctx.font = 'bold 10px monospace'
    ctx.textBaseline = 'top'
    ctx.fillText('STUDENT DEVELOPERS CELL', 72, 30)
    ctx.fillStyle = '#64748B'
    ctx.font = '9px monospace'
    ctx.fillText('CIT // 2025-2026', 72, 42)

    ctx.fillStyle = colors.bg
    const badgeText = member.division.toUpperCase()
    ctx.font = 'bold 11px monospace'
    const badgeW = ctx.measureText(badgeText).width + 24
    roundRect(ctx, 20, photoH - 30, badgeW, 24, 12); ctx.fill()
    ctx.fillStyle = colors.text
    ctx.textBaseline = 'middle'
    ctx.fillText(badgeText, 32, photoH - 18)

    ctx.fillStyle = '#09090B'
    ctx.font = 'bold 26px sans-serif'
    ctx.textBaseline = 'top'
    ctx.fillText(member.name, 24, photoH + 10)
    ctx.fillStyle = colors.accent === '#09090B' ? '#3633CE' : colors.bg
    ctx.font = 'bold 14px sans-serif'
    ctx.fillText(member.role, 24, photoH + 42)
    ctx.fillStyle = '#64748B'
    ctx.font = '12px sans-serif'
    ctx.fillText(member.program, 24, photoH + 62)
    ctx.fillStyle = '#94A3B8'
    ctx.font = '10px monospace'
    ctx.textAlign = 'right'
    ctx.fillText(member.id.toUpperCase(), W - 24, photoH + 64)
    ctx.textAlign = 'left'

    ctx.fillStyle = colors.bg
    ctx.fillRect(0, H - 32, W, 32)
    ctx.fillStyle = colors.text
    ctx.font = 'bold 10px monospace'
    ctx.textBaseline = 'middle'
    ctx.fillText('OPEN SOURCE & INNOVATION', 24, H - 16)
    ctx.fillStyle = '#CFFF5E'
    ctx.beginPath(); ctx.arc(W - 24, H - 16, 4, 0, Math.PI * 2); ctx.fill()

  } else {
    if (logoImg) ctx.drawImage(logoImg, W / 2 - 40, 60, 80, 80)
    ctx.fillStyle = '#09090B'
    ctx.font = 'bold 16px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    ctx.fillText('Student Developers Cell', W / 2, 160)
    ctx.fillStyle = '#64748B'
    ctx.font = '11px sans-serif'
    ctx.fillText('Coimbatore Institute of Technology', W / 2, 184)
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(80, 210); ctx.lineTo(W - 80, 210); ctx.stroke()
    ctx.fillStyle = '#09090B'
    ctx.font = 'bold 12px sans-serif'
    ctx.fillText('From Restlessness To A System.', W / 2, 226)
    ctx.textAlign = 'left'
    ctx.font = '11px sans-serif'
    ;['01  LEARN — Zero-fluff fundamentals', '02  BUILD — Ship working code',
      '03  REVIEW — Honest peer critique',   '04  SHOWCASE — Public demo proof']
      .forEach((s, i) => ctx.fillText(s, 40, 268 + i * 28))
    ctx.textAlign = 'center'
    ctx.fillStyle = '#64748B'
    ctx.font = '10px monospace'
    ctx.fillText(member.name.toUpperCase(), W / 2, 400)
    ctx.fillText(member.division.toUpperCase(), W / 2, 418)
    ctx.fillStyle = colors.bg
    ctx.fillRect(0, H - 44, W, 44)
    ctx.fillStyle = colors.text
    ctx.font = 'bold 10px monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('OPEN SOURCE & TECHNOLOGY BUILDERS', W / 2, H - 22)
  }
  return canvas.toDataURL('image/png')
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

// ─── Component ───────────────────────────────────────────────────────────────

interface MemberLanyardCardProps {
  member: TeamMember
  onClick?: () => void
}

export function MemberLanyardCard({ member, onClick }: MemberLanyardCardProps) {
  const [frontUrl, setFrontUrl] = useState('')
  const [backUrl,  setBackUrl]  = useState('')
  const [prewarmed, setPrewarmed] = useState(false)
  const [inView,   setInView]   = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const canvasRef    = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const { activeRowTop, setActiveRowTop } = useActiveRow()

  // ── Pre-warm canvas ID card textures ahead of arrival ──────────────────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setPrewarmed(e.isIntersecting),
      { rootMargin: '600px' }
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  // ── Track viewport visibility ──────────────────────────────────────────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { rootMargin: '40px 0px 40px 0px' }
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  // ── Draw canvas ID card (once, lazily) ────────────────────────────────────
  useEffect(() => {
    if (!prewarmed || frontUrl) return

    if (!canvasRef.current) canvasRef.current = document.createElement('canvas')
    const canvas = canvasRef.current

    const avatarP = member.avatar
      ? new Promise<HTMLImageElement | null>((res) => {
          const img = new Image(); img.crossOrigin = 'anonymous'
          img.onload  = () => res(img)
          img.onerror = () => {
            const i2 = new Image()
            i2.onload  = () => res(i2)
            i2.onerror = () => res(null)
            i2.src = member.avatar
          }
          img.src = member.avatar
        })
      : Promise.resolve(null)

    const logoP = new Promise<HTMLImageElement | null>((res) => {
      const img = new Image(); img.crossOrigin = 'anonymous'
      img.onload  = () => res(img)
      img.onerror = () => res(null)
      img.src = sdcLogoUrl
    })

    Promise.all([avatarP, logoP]).then(([av, lo]) => {
      try {
        setFrontUrl(drawMemberCard(canvas, member, av, lo, 'front'))
        setBackUrl (drawMemberCard(canvas, member, av, lo, 'back'))
      } catch {
        setFrontUrl(drawMemberCard(canvas, member, null, lo, 'front'))
        setBackUrl (drawMemberCard(canvas, member, null, lo, 'back'))
      }
    })
  }, [member, prewarmed, frontUrl])

  const colors = getColors(member.division)
  const strapColor = STRAP_COLORS[member.division] || '#111111'

  const getDocTop = () => {
    if (!containerRef.current) return null
    return Math.round(containerRef.current.getBoundingClientRect().top + window.scrollY)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    const top = getDocTop()
    if (top !== null) {
      setActiveRowTop(top)
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  const handleTouchStart = () => {
    const top = getDocTop()
    if (top !== null) {
      setActiveRowTop(top)
    }
  }

  // Row matching: check if this card belongs to the currently hovered horizontal row
  const myDocTop = containerRef.current
    ? Math.round(containerRef.current.getBoundingClientRect().top + window.scrollY)
    : null
  const isRowActive =
    activeRowTop !== null && myDocTop !== null
      ? Math.abs(myDocTop - activeRowTop) < 35
      : false

  // Play lanyard effect for cards in the active row while in viewport
  const isLanyardActive = inView && (isHovered || isRowActive)

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      className={clsx(
        "group cursor-pointer relative rounded-2xl border-2 border-ink shadow-hard-soft hover:shadow-hard transition-all duration-300 overflow-hidden",
        isLanyardActive ? "bg-[#0B0E17]" : "bg-white"
      )}
    >
      {/*
       * ─ LANYARD (Three.js) ───────────────────────────────────────────────
       * Active when hovering over the row!
       * Space is styled with deep studio contrast, division ambient spotlight, and top hanger bracket.
       */}
      {isLanyardActive && frontUrl && backUrl ? (
        <div
          style={{
            width: '100%',
            height: 440,
            background: `radial-gradient(circle at 50% 40%, ${hexToRgba(colors.accent, 0.32)} 0%, ${hexToRgba(colors.bg, 0.16)} 45%, #0B0E17 80%)`,
          }}
          className="relative overflow-hidden transition-all duration-300"
        >
          {/* Studio subtle dot grid pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />

          {/* Lanyard Top Hanger Bracket */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <div className="h-2 w-12 rounded-b-md border-b-2 border-x-2 border-ink bg-slate-900/90 shadow-xs" />
          </div>

          {/* 3D Lanyard Canvas */}
          <Lanyard
            frontImage={frontUrl}
            backImage={backUrl}
            imageFit="cover"
            cardColor="#F5F0E8"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.15}
            size={0.72}
            anchor="center"
            strapLength={0.38}
            strapColor={strapColor}
            strapWidth={0.55}
            metal="silver"
            gravity={1.25}
            damping={0.52}
            elasticity={0.5}
            breeze={0.08}
            interactive
            intro={true}
          />

          {/* Studio telemetry badge */}
          <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between pointer-events-none z-10">
            <span className="pixel text-[8.5px] font-bold text-white/50 tracking-wider">
              {member.id}
            </span>
            <span className="pixel text-[8px] font-bold text-white/80 tracking-wider flex items-center gap-1.5 bg-black/60 px-2 py-0.5 rounded-full border border-white/20 backdrop-blur-xs shadow-xs">
              <span
                className="h-1.5 w-1.5 rounded-full animate-ping"
                style={{ backgroundColor: colors.accent }}
              />
              DRAG BADGE
            </span>
          </div>
        </div>
      ) : (
        /*
         * Static ID card preview while resting or outside active row
         */
        <div
          style={{ width: '100%', height: 440 }}
          className="relative flex items-center justify-center p-5 bg-creamDeep/35 transition-colors duration-300"
        >
          {frontUrl ? (
            <img
              src={frontUrl}
              alt={`${member.name} ID Card`}
              loading="lazy"
              className="max-h-full max-w-full rounded-[14px] border-2 border-ink shadow-hard object-contain transition-transform duration-300 group-hover:scale-102"
            />
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="h-16 w-16 rounded-full border-2 border-ink bg-creamDeep animate-pulse" />
              <span className="pixel text-[9px] text-ink/40">LOADING...</span>
            </div>
          )}
        </div>
      )}

      {/* Name strip */}
      <div
        className={clsx(
          "px-3 py-2.5 border-t-2 border-ink transition-colors duration-300",
          isLanyardActive ? "bg-creamDeep text-ink" : "bg-cream text-ink"
        )}
      >
        <h3 className="font-display text-sm font-black uppercase tracking-tight text-ink group-hover:text-peri transition-colors leading-snug line-clamp-1">
          {member.name}
        </h3>
        <p className="mt-0.5 text-xs font-bold text-peri line-clamp-1">{member.role}</p>
        <p className="mt-0.5 text-[10px] font-medium text-inkSoft line-clamp-1">{member.division}</p>
      </div>
    </div>
  )
}
