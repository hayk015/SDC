"use client";
import clsx from 'clsx'
import { Button } from '../components/ui/Button'
import { Speckles } from '../components/ui/Speckles'
import { PixelHeart } from '../components/ui/PixelArt'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavigation } from '../context/NavigationContext'
import { ORDERED_EVENTS, EventDetail } from '../data/eventsData'
import { ArrowRight, Sparkles } from 'lucide-react'

export function Events() {
  const { ref, isVisible } = useScrollReveal()
  const { navigate, openEvent } = useNavigation()

  return (
    <section id="events" className="scroll-mt-24 bg-cream">
      <div className="px-0 py-10 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-10">
          <div>
            <span className="pixel text-[10px] text-ink uppercase">
              CHRONOLOGICAL TIMELINE // 01 TO 06
            </span>
            <h2 className="h2 mt-1">Official Events &amp; Workshops</h2>
          </div>
          <Button variant="secondary" size="md" onClick={() => navigate('events')}>
            <span>Explore All 6 With Effects</span>
            <ArrowRight size={14} className="ml-1" />
          </Button>
        </div>

        <div
          ref={ref}
          className={clsx(
            'relative mx-1 mt-6 rounded-[32px] border-[3px] border-ink bg-lime p-4 md:mx-4 md:p-6 reveal-scale',
            isVisible && 'visible'
          )}
        >
          <Speckles />
          <div className="pointer-events-none absolute inset-x-8 bottom-8 h-2 rounded-full bg-[#93A7B8]/50" />
          <div className="pointer-events-none absolute inset-x-16 bottom-6 h-2 rounded-full bg-[#767DE2]/40" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {ORDERED_EVENTS.map((event, i) => (
              <EventCardC
                key={event.id}
                event={event}
                index={i}
                parentVisible={isVisible}
                onExplore={() => openEvent(event.slug)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function EventCardC({
  event,
  index,
  parentVisible,
  onExplore,
}: {
  event: EventDetail
  index: number
  parentVisible: boolean
  onExplore: () => void
}) {
  return (
    <article
      className={clsx(
        'flex flex-col overflow-hidden rounded-[36px] border-2 border-ink bg-cream card-hover reveal',
        parentVisible && 'visible',
        `stagger-${(index % 3) + 1}`
      )}
    >
      <div className="pt-6" aria-hidden="true" />
      <div className={`${event.accentColor.blob} h-32 border-y-2 border-ink relative overflow-hidden flex items-center justify-between px-6`} aria-hidden="true">
        <span className="pixel text-2xl font-black text-white/30">
          0{event.order}
        </span>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-sm">
          <Sparkles size={16} className="text-lime" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <span className="pixel rounded-full border border-ink bg-creamDeep px-2.5 py-1 text-[9px] text-ink font-bold">
              0{event.order}
            </span>
            <span
              className={clsx(
                'rounded-full border border-ink px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink',
                event.accentColor.badgeBg
              )}
            >
              {event.category}
            </span>
          </div>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-creamDeep">
            <PixelHeart cell="2.5px" on="#FE98F4" off="#F691ED" />
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-black uppercase leading-tight tracking-tight text-ink">
          {event.title}
        </h3>

        <p className="mt-2 text-xs text-inkSoft leading-relaxed line-clamp-2">
          {event.tagline}
        </p>

        <div className="mt-4 rounded-xl border border-ink/30 bg-creamDeep p-2.5 text-[11px] font-medium text-ink">
          <span className="font-bold text-peri">Lead:</span> {event.speakersOrLead}
        </div>

        <div className="mt-6 flex items-center justify-between gap-2 border-t border-ink/20 pt-4">
          <span className="font-mono text-[11px] font-bold uppercase text-inkSoft">
            {event.dateLabel}
          </span>
          <Button variant="secondary" size="sm" onClick={onExplore}>
            Details &amp; Effect
          </Button>
        </div>
      </div>
    </article>
  )
}