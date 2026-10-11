import { ReactNode } from 'react'
import clsx from 'clsx'

interface MarqueeProps {
  children: ReactNode
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
  vertical?: boolean
  repeat?: number
  speedSeconds?: number
}

/**
 * Magic UI style Marquee:
 * Smooth, infinite continuous scrolling ticker that supports pause on hover,
 * reverse direction, and variable speed.
 */
export function Marquee({
  children,
  className = '',
  reverse = false,
  pauseOnHover = true,
  vertical = false,
  repeat = 4,
  speedSeconds = 30,
}: MarqueeProps) {
  return (
    <div
      className={clsx(
        'group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)]',
        vertical ? 'flex-col' : 'flex-row',
        className
      )}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          style={{
            animationDuration: `${speedSeconds}s`,
          }}
          className={clsx(
            'flex shrink-0 justify-around [gap:var(--gap)]',
            vertical
              ? 'animate-marquee-vertical flex-col'
              : 'animate-marquee flex-row',
            pauseOnHover && 'group-hover:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]'
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
export default Marquee
