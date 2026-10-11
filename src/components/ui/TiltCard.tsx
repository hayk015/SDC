import { useState, useRef, MouseEvent, ReactNode, CSSProperties } from 'react'
import clsx from 'clsx'

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  scale?: number
  perspective?: number
  glare?: boolean
  style?: CSSProperties
  onClick?: () => void
}

/**
 * React Bits style 3D Tilt Card:
 * Smooth 3D perspective rotation calculating mouse offset with realistic depth
 * and dynamic specular reflection glare.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 12,
  scale = 1.03,
  perspective = 1000,
  glare = true,
  style,
  onClick,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState<string>('')
  const [glarePosition, setGlarePosition] = useState<{ x: number; y: number; opacity: number }>({
    x: 50,
    y: 50,
    opacity: 0,
  })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const middleX = rect.width / 2
    const middleY = rect.height / 2

    const rotateX = ((y - middleY) / middleY) * -maxTilt
    const rotateY = ((x - middleX) / middleX) * maxTilt

    setTransform(
      `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
    )

    if (glare) {
      setGlarePosition({
        x: (x / rect.width) * 100,
        y: (y / rect.height) * 100,
        opacity: 0.35,
      })
    }
  }

  const handleMouseLeave = () => {
    setTransform(`perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`)
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform,
        transition: 'transform 0.18s cubic-bezier(0.2, 0.8, 0.4, 1)',
        transformStyle: 'preserve-3d',
        ...style,
      }}
      className={clsx('relative overflow-hidden', onClick && 'cursor-pointer', className)}
    >
      {children}

      {/* Dynamic Specular Glare Reflection */}
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glarePosition.opacity,
            background: `radial-gradient(circle 320px at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 255, 255, 0.4), transparent 80%)`,
          }}
        />
      )}
    </div>
  )
}
export default TiltCard
