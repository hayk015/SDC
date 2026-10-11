"use client";
import { useState } from 'react'
import { ArrowRight, Calendar, MapPin, Sparkles, ExternalLink } from 'lucide-react'
import { AccordionGallery, AccordionGalleryItem } from '../ui/AccordionGallery'
import { StrokeText } from '../ui/StrokeText'
import { TextType } from '../ui/TextType'
import { ORDERED_EVENTS } from '../../data/eventsData'

// Real event photography
const inag11 = '/event/inaguration/WhatsApp Image 2026-10-05 at 14.50.47.jpeg'
const skill1 = '/event/skillissues/DAW06183.JPG.jpeg'
const dusted3 = '/event/DSADusted/WhatsApp Image 2026-10-05 at 15.10.34.jpeg'
const challenge1 = '/event/DSAChallenge/WhatsApp Image 2026-10-05 at 15.13.17.jpeg'
const pitch1 = '/event/howtopich/WhatsApp Image 2026-10-05 at 15.17.18.jpeg'
const git1 = '/event/git/WhatsApp Image 2026-10-05 at 15.23.24 (1).jpeg'

const EVENT_PHOTOS = [
  inag11,
  skill1,
  dusted3,
  challenge1,
  pitch1,
  git1,
]

interface EventAccordionShowcaseProps {
  onOpenEvent: (slug: string) => void
}

export function EventAccordionShowcase({ onOpenEvent }: EventAccordionShowcaseProps) {
  const [selectedIndex, setSelectedIndex] = useState(1) // Default to Skill Issues (index 1)

  const items: AccordionGalleryItem[] = ORDERED_EVENTS.map((ev, idx) => ({
    image: EVENT_PHOTOS[idx] || inag11,
    label: ev.shortTitle.replace(/^\d+\.\s*/, ''),
    badge: `0${ev.order} // ${ev.category.toUpperCase()}`,
    subtitle: `${ev.dateLabel} • ${ev.speakersOrLead.split('(')[0].trim()}`,
    link: `#event-${ev.slug}`,
    order: ev.order,
  }))

  const activeEvent = ORDERED_EVENTS[selectedIndex] || ORDERED_EVENTS[0]

  // Dynamic typing text array for TextType component
  const dynamicTypingTexts = [
    activeEvent.tagline,
    `Keynote & Lead: ${activeEvent.speakersOrLead}`,
    `${activeEvent.stats[0]?.label || 'Attendance'}: ${activeEvent.stats[0]?.value || '100%'}`,
    activeEvent.description.slice(0, 140) + '...',
  ]

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Header kicker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-ink pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="pixel text-[10px] text-lime bg-ink px-2.5 py-1 rounded-full border border-lime shadow-[2px_2px_0_#000] flex items-center gap-1.5">
              <Sparkles size={12} className="text-lime" />
              <span>OFFICIAL EVENT ARCHIVES</span>
            </span>
            <span className="font-mono text-xs text-inkSoft">CIT SDC CHAPTER</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-ink">
            Interactive Event Gallery
          </h2>
          <p className="font-mono text-xs sm:text-sm text-inkSoft mt-1">
            HOVER OVER ANY ARCHIVE SHEET TO EXPAND • DYNAMIC STROKE & TYPEWRITER TELEMETRY
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenEvent(activeEvent.slug)}
          className="self-start md:self-auto flex items-center gap-2 rounded-2xl border-2 border-ink bg-lime px-5 py-2.5 font-display text-xs font-black uppercase text-ink shadow-hard hover:bg-pink hover:-translate-y-0.5 active:scale-95 transition-all"
        >
          <span>Open {activeEvent.shortTitle.replace(/^\d+\.\s*/, '')}</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Accordion Gallery Component with Hover Expand, Parallax, Tilt, Grayscale */}
      <div className="rounded-3xl border-3 border-ink bg-creamDeep p-3 sm:p-4 shadow-hard">
        <AccordionGallery
          items={items}
          defaultIndex={selectedIndex}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#CFFF5E"
          overlayColor="#060010"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={460}
          gap={10}
          radius={16}
          orientation="horizontal"
          onSelect={(idx) => setSelectedIndex(idx)}
        />
      </div>

      {/* Dynamic Event Details with StrokeText and TextType Automation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: StrokeText Automated Title & Badges */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border-3 border-ink bg-white p-6 sm:p-8 shadow-hard">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="pixel text-[10px] text-ink bg-lime px-3 py-1 rounded-full border border-ink font-bold shadow-[2px_2px_0_#000]">
                0{activeEvent.order} // {activeEvent.category.toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-ink bg-creamDeep border border-ink px-3 py-1 rounded-full">
                <Calendar size={13} className="text-peri" />
                {activeEvent.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-ink bg-creamDeep border border-ink px-3 py-1 rounded-full">
                <MapPin size={13} className="text-pink" />
                CIT Campus
              </span>
            </div>

            {/* StrokeText Dynamic Title Automation */}
            <div className="overflow-hidden min-h-[90px] flex items-center">
              <StrokeText
                text={activeEvent.title.toUpperCase()}
                strokeColor="#6F21AD"
                fillColor="#0A0B10"
                strokeWidth={1.8}
                drawDuration={1.2}
                fillDelay={0.25}
                stagger={0.04}
                trigger="mount"
                fillMode="wipe"
                fontSize={42}
                fontWeight={900}
                letterSpacing={-1.5}
              />
            </div>

            {/* Tagline */}
            <p className="font-mono text-xs sm:text-sm font-bold text-peri mt-2 uppercase tracking-wide">
              {activeEvent.tagline}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t-2 border-ink/10">
            <div className="rounded-xl border border-ink/20 bg-cream/70 p-3">
              <span className="pixel text-[8.5px] text-inkSoft uppercase">{activeEvent.stats[0]?.label || 'METRIC'}</span>
              <p className="font-display text-base font-black text-ink">{activeEvent.stats[0]?.value || '100+'}</p>
            </div>
            <div className="rounded-xl border border-ink/20 bg-cream/70 p-3">
              <span className="pixel text-[8.5px] text-inkSoft">SPEAKER</span>
              <p className="font-display text-xs font-black text-ink line-clamp-1">{activeEvent.speakersOrLead}</p>
            </div>
            <div className="rounded-xl border border-ink/20 bg-cream/70 p-3">
              <span className="pixel text-[8.5px] text-inkSoft">CATEGORY</span>
              <p className="font-display text-xs font-black text-[#0099D6]">{activeEvent.category.toUpperCase()}</p>
            </div>
          </div>
        </div>

        {/* Right Column: TextType Real-time Typing Console & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border-3 border-ink bg-[#0B091A] text-cream p-6 sm:p-8 shadow-hard">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-cream/20 mb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-lime animate-pulse inline-block" />
                <span className="font-mono text-[10px] font-black uppercase tracking-widest text-lime">
                  TELEMETRY CONSOLE // STREAM
                </span>
              </div>
              <span className="font-mono text-[9px] text-cream/60">
                ACTIVE_EVENT_ID: 0{activeEvent.order}
              </span>
            </div>

            {/* TextType Animation for Event Details */}
            <div className="min-h-[140px] flex items-start py-2">
              <TextType
                texts={dynamicTypingTexts}
                typingSpeed={45}
                deletingSpeed={30}
                pauseDuration={2200}
                showCursor
                cursorCharacter="▌"
                className="text-xs sm:text-sm font-mono text-cyan-300 leading-relaxed"
              />
            </div>

            {/* Key Topics Badges */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {activeEvent.highlights.slice(0, 3).map((hl, i) => (
                <span
                  key={i}
                  className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[9.5px] text-cream/90"
                >
                  {hl}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mt-6 pt-4 border-t border-cream/20">
            <button
              type="button"
              onClick={() => onOpenEvent(activeEvent.slug)}
              className="w-full flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-ink bg-lime px-4 py-2.5 font-display text-xs font-black uppercase text-ink shadow-hard hover:bg-pink transition-all active:scale-95"
            >
              <span>Explore Full Report</span>
              <ExternalLink size={13} />
            </button>

            <span className="font-mono text-[10px] text-cream/70 text-center">
              Event #{activeEvent.order} of {ORDERED_EVENTS.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventAccordionShowcase
