"use client";
import { useState, useRef, MouseEvent, ReactNode, CSSProperties } from 'react'
import clsx from 'clsx'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightColor?: string
  borderColor?: string
  style?: CSSProperties
  onClick?: () => void
}

/**
 * Magic UI style Spotlight Card:
 * Renders a radial glow spotlight that tracks mouse position across the card surface
 * and creates an interactive specular border highlight.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(207, 255, 94, 0.22)',
  borderColor = 'rgba(254, 152, 244, 0.45)',
  style,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={style}
      className={clsx(
        'relative overflow-hidden transition-all duration-300',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Background Spotlight Layer */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />

      {/* Border Spotlight Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, ${borderColor}, transparent 65%)`,
          maskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          WebkitMaskImage: 'linear-gradient(black, black) content-box, linear-gradient(black, black)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '2px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  )
}
export default SpotlightCard
