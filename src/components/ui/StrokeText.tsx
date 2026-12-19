"use client";
import { useEffect, useState } from 'react'
import clsx from 'clsx'

export interface StrokeTextProps {
  text: string
  strokeColor?: string
  fillColor?: string
  strokeWidth?: number
  drawDuration?: number
  fillDelay?: number
  stagger?: number
  ease?: string
  trigger?: 'mount' | 'hover'
  fillMode?: 'wipe' | 'fade' | 'none'
  fontSize?: number | string
  fontWeight?: number | string
  letterSpacing?: number
  reverse?: boolean
  className?: string
}

export function StrokeText({
  text,
  strokeColor = '#A78BFA',
  fillColor = '#F8FAFC',
  strokeWidth = 1.4,
  drawDuration = 1.6,
  fillDelay = 0.2,
  trigger = 'mount',
  fillMode = 'wipe',
  fontSize = 64,
  fontWeight = 800,
  letterSpacing = -2,
  className = '',
}: StrokeTextProps) {
  const [animKey, setAnimKey] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  // Re-trigger stroke animation whenever text changes
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setAnimKey((k) => k + 1))
    return () => window.cancelAnimationFrame(id)
  }, [text])

  const fontSizeCss = typeof fontSize === 'number' ? `${fontSize}px` : fontSize

  // Unique key per text render for CSS keyframes
  const strokeAnimDuration = `${drawDuration}s`
  const fillAnimDelay = `${drawDuration * fillDelay}s`

  return (
    <div
      key={animKey}
      onMouseEnter={() => {
        if (trigger === 'hover') {
          setIsHovered(true)
          setAnimKey((k) => k + 1)
        }
      }}
      onMouseLeave={() => {
        if (trigger === 'hover') setIsHovered(false)
      }}
      className={clsx('relative inline-block select-none overflow-visible', className)}
    >
      <svg
        className="w-full overflow-visible"
        viewBox="0 0 1000 120"
        preserveAspectRatio="xMinYMid meet"
        style={{ height: 'auto', minHeight: '60px' }}
      >
        <defs>
          <style>{`
            @keyframes strokeDraw-${animKey} {
              0% {
                stroke-dashoffset: 1200;
                fill: transparent;
              }
              70% {
                stroke-dashoffset: 0;
                fill: transparent;
              }
              100% {
                stroke-dashoffset: 0;
                fill: ${fillMode === 'none' ? 'transparent' : fillColor};
              }
            }

            @keyframes fillWipe-${animKey} {
              0% {
                clip-path: inset(0 100% 0 0);
              }
              100% {
                clip-path: inset(0 0 0 0);
              }
            }

            .stroke-text-path-${animKey} {
              stroke-dasharray: 1200;
              stroke-dashoffset: 0;
              animation: strokeDraw-${animKey} ${strokeAnimDuration} cubic-bezier(0.25, 1, 0.5, 1) forwards;
              animation-delay: 0.05s;
            }

            .stroke-text-fill-${animKey} {
              animation: fillWipe-${animKey} 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
              animation-delay: ${fillAnimDelay};
            }
          `}</style>
        </defs>

        {/* Dynamic Stroke SVG Text */}
        <text
          x="0"
          y="85"
          className={`stroke-text-path-${animKey}`}
          style={{
            fontSize: fontSizeCss,
            fontWeight,
            letterSpacing: `${letterSpacing}px`,
            stroke: strokeColor,
            strokeWidth: `${strokeWidth}px`,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            paintOrder: 'stroke fill',
            fontFamily: '"Montserrat", "Outfit", -apple-system, sans-serif',
          }}
        >
          {text}
        </text>

        {/* Crisp Filled Text with wipe/fade effect */}
        {fillMode === 'wipe' && (trigger === 'mount' || isHovered) && (
          <text
            x="0"
            y="85"
            className={`stroke-text-fill-${animKey}`}
            style={{
              fontSize: fontSizeCss,
              fontWeight,
              letterSpacing: `${letterSpacing}px`,
              fill: fillColor,
              fontFamily: '"Montserrat", "Outfit", -apple-system, sans-serif',
            }}
          >
            {text}
          </text>
        )}
      </svg>
    </div>
  )
}

export default StrokeText
