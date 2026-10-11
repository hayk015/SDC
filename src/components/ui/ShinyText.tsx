import { CSSProperties, ReactNode } from 'react'
import clsx from 'clsx'

interface ShinyTextProps {
  children: ReactNode
  className?: string
  shimmerWidth?: number
  speed?: number
  style?: CSSProperties
}

/**
 * React Bits style ShinyText:
 * Text with an animated high-contrast shimmering gradient reflection.
 */
export function ShinyText({
  children,
  className = '',
  shimmerWidth = 100,
  speed = 4,
  style,
}: ShinyTextProps) {
  return (
    <span
      style={
        {
          '--shimmer-width': `${shimmerWidth}px`,
          '--speed': `${speed}s`,
          backgroundImage:
            'linear-gradient(120deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0.85) 50%, rgba(255, 255, 255, 0) 70%)',
          backgroundSize: '200% 100%',
          WebkitBackgroundClip: 'text',
          animationDuration: `${speed}s`,
          ...style,
        } as CSSProperties
      }
      className={clsx(
        'inline-block animate-shiny-text bg-clip-text text-transparent transition-all',
        className
      )}
    >
      {children}
    </span>
  )
}
export default ShinyText
