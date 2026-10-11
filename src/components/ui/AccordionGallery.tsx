"use client";
import { useState, useRef } from 'react'
import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'

export interface AccordionGalleryItem {
  image: string
  label: string
  link?: string
  badge?: string
  subtitle?: string
  order?: number
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[]
  defaultIndex?: number
  expandRatio?: number
  trigger?: 'hover' | 'click'
  accentColor?: string
  overlayColor?: string
  textColor?: string
  grayscale?: boolean
  showLabels?: boolean
  duration?: number
  ease?: string
  parallax?: number
  tilt?: number
  stagger?: number
  height?: number | string
  gap?: number
  radius?: number
  orientation?: 'horizontal' | 'vertical'
  className?: string
  onSelect?: (index: number, item: AccordionGalleryItem) => void
}

export function AccordionGallery({
  items,
  defaultIndex = 0,
  expandRatio = 0.52,
  trigger = 'hover',
  accentColor = '#ffffff',
  overlayColor = '#060010',
  textColor = '#ffffff',
  grayscale = true,
  showLabels = true,
  duration = 0.6,
  parallax = 0.5,
  tilt = 8,
  height = 460,
  gap = 10,
  radius = 16,
  orientation = 'horizontal',
  className = '',
  onSelect,
}: AccordionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex)
  const [tiltOffset, setTiltOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement | null>(null)

  const handleItemActivate = (index: number) => {
    setActiveIndex(index)
    if (items[index]) {
      onSelect?.(index, items[index])
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, isExpanded: boolean) => {
    if (!isExpanded || tilt === 0) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTiltOffset({ x: x * tilt, y: -y * tilt })
  }

  const handleMouseLeave = () => {
    setTiltOffset({ x: 0, y: 0 })
  }

  const heightCss = typeof height === 'number' ? `${height}px` : height

  return (
    <div
      ref={containerRef}
      className={clsx(
        'relative w-full flex select-none overflow-hidden transition-all',
        orientation === 'horizontal' ? 'flex-row' : 'flex-col',
        className
      )}
      style={{
        height: heightCss,
        gap: `${gap}px`,
      }}
    >
      {items.map((item, index) => {
        const isExpanded = activeIndex === index
        const collapsedRatio = (1 - expandRatio) / Math.max(1, items.length - 1)
        const currentRatio = isExpanded ? expandRatio : collapsedRatio

        return (
          <div
            key={item.label + index}
            onClick={() => handleItemActivate(index)}
            onMouseEnter={() => {
              if (trigger === 'hover') handleItemActivate(index)
            }}
            onMouseMove={(e) => handleMouseMove(e, isExpanded)}
            onMouseLeave={handleMouseLeave}
            className={clsx(
              'group relative overflow-hidden cursor-pointer transition-all preserve-3d',
              isExpanded ? 'z-10 shadow-xl ring-2 ring-lime/70' : 'z-0 opacity-80 hover:opacity-100'
            )}
            style={{
              flex: `${currentRatio * 100} 1 0%`,
              borderRadius: `${radius}px`,
              transitionDuration: `${duration}s`,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transform: isExpanded
                ? `perspective(1000px) rotateY(${tiltOffset.x}deg) rotateX(${tiltOffset.y}deg)`
                : 'perspective(1000px) rotateY(0deg) rotateX(0deg)',
            }}
          >
            {/* Background Photograph with Grayscale and Parallax */}
            <div
              className="absolute inset-0 h-full w-full overflow-hidden"
              style={{
                borderRadius: `${radius}px`,
              }}
            >
              <img
                src={item.image}
                alt={item.label}
                className={clsx(
                  'h-full w-full object-cover transition-all',
                  grayscale && !isExpanded ? 'grayscale contrast-125 brightness-75' : 'grayscale-0 contrast-100 brightness-100'
                )}
                style={{
                  transitionDuration: `${duration * 1.2}s`,
                  transform: isExpanded && parallax > 0
                    ? `scale(1.08) translate(${tiltOffset.x * parallax * 1.5}px, ${-tiltOffset.y * parallax * 1.5}px)`
                    : 'scale(1)',
                }}
              />
            </div>

            {/* Gradient Overlay */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity"
              style={{
                backgroundColor: overlayColor,
                opacity: isExpanded ? 0.3 : 0.6,
                background: `linear-gradient(to top, ${overlayColor} 0%, rgba(6,0,16,0.3) 60%, transparent 100%)`,
                transitionDuration: `${duration}s`,
              }}
            />

            {/* Active Border Glow */}
            {isExpanded && (
              <div
                className="absolute inset-0 pointer-events-none border-2 transition-all rounded-inherit"
                style={{
                  borderColor: accentColor === '#ffffff' ? '#CFFF5E' : accentColor,
                  borderRadius: `${radius}px`,
                }}
              />
            )}

            {/* Content & Labels */}
            {showLabels && (
              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between pointer-events-none">
                {/* Top Badge */}
                <div className="flex items-center justify-between">
                  <span
                    className={clsx(
                      'pixel text-[9px] px-2.5 py-1 rounded-full border border-ink/40 shadow-sm transition-all',
                      isExpanded
                        ? 'bg-lime text-ink font-bold shadow-[2px_2px_0_#000]'
                        : 'bg-ink/80 text-cream backdrop-blur-sm'
                    )}
                  >
                    {item.badge || `EVENT 0${(item.order ?? index + 1)}`}
                  </span>

                  {isExpanded && item.link && (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-ink border border-ink shadow-hard">
                      <ArrowUpRight size={14} />
                    </span>
                  )}
                </div>

                {/* Bottom Label and Info */}
                <div className="flex flex-col">
                  {isExpanded ? (
                    <div className="flex flex-col gap-1 animate-fade-in">
                      {item.subtitle && (
                        <p className="font-mono text-[10px] text-lime font-bold uppercase tracking-wider">
                          {item.subtitle}
                        </p>
                      )}
                      <h4
                        className="font-display text-lg sm:text-xl font-black uppercase tracking-tight drop-shadow-md"
                        style={{ color: textColor }}
                      >
                        {item.label}
                      </h4>
                    </div>
                  ) : (
                    <div
                      className={clsx(
                        'transition-opacity',
                        orientation === 'horizontal' ? 'origin-bottom-left' : ''
                      )}
                    >
                      <span
                        className="font-display text-xs sm:text-sm font-black uppercase tracking-wider text-white/90 drop-shadow line-clamp-1"
                        style={{ color: textColor }}
                      >
                        {item.label}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default AccordionGallery
