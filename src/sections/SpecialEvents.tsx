"use client";
import clsx from 'clsx'
import { Button } from '../components/ui/Button'
import { PixelSpark } from '../components/ui/PixelArt'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Calendar, Sparkles } from 'lucide-react'

interface UpcomingEventItem {
  chip: string[]
  title: string
  lines: string[]
  venue: string
  actions: Array<{ label: string; color: 'sky' | 'pink' }>
  raise?: boolean
}

const UPCOMING_ITEMS: UpcomingEventItem[] = [
  {
    chip: ['25 OCT', '2026'],
    title: 'Talk of Choice',
    lines: ['KEYNOTE: CAREERS IN TECH', 'INDUSTRY PERSPECTIVES'],
    venue: 'MAIN AUDITORIUM / CIT',
    actions: [{ label: 'Register', color: 'sky' }],
  },
  {
    chip: ['10 NOV', 'ENTRY FREE'],
    title: 'Demo Night & Sprint',
    lines: ['SDC SPEED CODING SHOWCASE', 'LIVE PRODUCT PITCHES'],
    venue: 'INNOVATION LAB / SDC',
    actions: [{ label: 'Join', color: 'pink' }],
  },
  {
    chip: ['26 NOV', '7 PM'],
    title: 'Prize Quiz & Hackathon',
    lines: ['ALL AND EVERYTHING', 'TEAMS OF 2 OR MORE', 'CASH PRIZES & MERCH'],
    venue: 'CIT MAIN BLOCK',
    actions: [
      { label: 'Register', color: 'sky' },
      { label: 'Join', color: 'pink' },
    ],
    raise: true,
  },
]

export function UpcomingEvents() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="upcoming-events" className="scroll-mt-24 bg-peri text-cream">
      <div className="px-6 py-10 md:px-10 md:py-16">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 rounded-full bg-lime border border-ink animate-pulse" />
              <span className="pixel text-[10px] text-lime">SDC CIT // NEXT SESSIONS</span>
            </div>
            <h2 className="h2 mt-1 text-cream">Upcoming Events</h2>
          </div>
          <div className="hidden text-right md:block">
            <span className="day-chip bg-ink/50 border-white/20 text-lime">
              <Calendar size={13} className="text-lime" />
              <span className="pixel text-[9px]">2026–27 CALENDAR</span>
            </span>
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-normal text-[#C9C8FF] md:text-base">
          Upcoming build sprints, hackathons, demo nights, and tech sessions planned for the term.
          Join the community to get early invitations and register for upcoming tracks.
        </p>

        <div ref={ref} className="mt-8 grid gap-5 md:grid-cols-3">
          {UPCOMING_ITEMS.map((item, i) => (
            <UpcomingCard
              key={item.title}
              item={item}
              index={i}
              parentVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function UpcomingCard({
  item,
  index,
  parentVisible,
}: {
  item: UpcomingEventItem
  index: number
  parentVisible: boolean
}) {
  return (
    <article
      className={clsx(
        'flex flex-col overflow-hidden rounded-[40px] border-2 border-ink bg-cream p-7 text-ink card-hover reveal',
        item.raise ? 'lg:-translate-y-8' : '',
        parentVisible && 'visible',
        `stagger-${index + 1}`
      )}
    >
      <div className="flex flex-wrap gap-2">
        {item.chip.map((c) => (
          <span
            key={c}
            className="pixel rounded-full border-2 border-ink bg-[#FFFFE6] px-3 py-1.5 text-[9px] font-bold text-ink"
          >
            {c}
          </span>
        ))}
      </div>

      <h3 className="mt-5 font-display text-2xl font-black uppercase tracking-tight text-ink">
        {item.title}
      </h3>

      <div className="mt-3 space-y-0.5 text-sm font-bold uppercase tracking-wide text-inkSoft">
        {item.lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
        <p className="text-peri font-extrabold">{item.venue}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3 pt-2">
        {item.actions.map((a) => (
          <Button
            key={a.label}
            variant={a.color === 'pink' ? 'secondary' : 'ghost'}
            className={a.color === 'sky' ? '!bg-sky !text-ink' : ''}
            href="#join"
          >
            {a.label}
          </Button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="flex items-center gap-1 font-mono text-[10px] text-inkSoft">
          <Sparkles size={11} className="text-peri" />
          <span>SDC CIT Track</span>
        </span>
        <PixelSpark cell="4px" color="#000000" className="animate-pulse-soft" />
      </div>
    </article>
  )
}

// Backward-compatible alias
export const SpecialEvents = UpcomingEvents
export default UpcomingEvents