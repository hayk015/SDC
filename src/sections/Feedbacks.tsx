"use client";
import clsx from 'clsx'
import { PixelPortrait } from '../components/ui/PixelArt'
import { useScrollReveal } from '../hooks/useScrollReveal'

const FEEDBACKS = [
  {
    name: 'DIANA',
    role: '2ND YEAR · ML',
    variant: 'pink' as const,
    quote:
      'It was awesome! Had an interesting conversation in a pleasant environment, nothing but positive vibes :) Now I build with the same team every week.',
  },
  {
    name: 'MARKO',
    role: '3RD YEAR · WEB',
    variant: 'blue' as const,
    quote:
      'The 9-minute rounds really work — we matched during the first forge night and shipped our first project together two weeks later.',
  },
]

export function Feedbacks() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="feedbacks" className="scroll-mt-24 bg-cream">
      <div className="px-6 py-10 md:px-10 md:py-16">
        <div className="section-head">
          <h2 className="h2">Feedbacks</h2>
        </div>

        <div ref={ref} className="mt-8 grid gap-8 lg:grid-cols-2">
          {FEEDBACKS.map((f, i) => (
            <figure
              key={f.name}
              className={clsx(
                'rounded-[24px] border-2 border-ink bg-cream p-5 md:p-6 card-hover reveal',
                isVisible && 'visible',
                `stagger-${i + 1}`
              )}
            >
              <figcaption className="mb-5 flex items-baseline gap-4">
                <span className="font-display text-2xl font-black uppercase tracking-tight">
                  {f.name}
                </span>
                <span className="pixel text-[9px] text-inkSoft/80">{f.role}</span>
              </figcaption>
              <div className="grid gap-8 sm:grid-cols-[minmax(0,180px)_1fr] sm:items-center">
                <PixelPortrait variant={f.variant} className="rounded-[28px] shadow-hard" />
                <blockquote className="text-base leading-normal md:text-lg">
                  “{f.quote}”
                </blockquote>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}