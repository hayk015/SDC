"use client";
import { useState, useEffect, useCallback, useMemo } from 'react'
import clsx from 'clsx'
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Clock,
  MapPin,
  User,
  Award,
  CheckCircle2,
  ArrowRight,
  Play,
  Pause,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Zap,
} from 'lucide-react'
import { ORDERED_EVENTS } from '../../data/eventsData'
import type { EventDetail } from '../../data/eventsData'
import { EVENT_PHOTOS } from '../../data/eventPhotos'
import {
  InaugurationEffect,
  SkillIssuesEffect,
  DsaDustedEffect,
  DsaChallengeEffect,
  PitchEffect,
  GitDeploymentEffect,
} from './EventAnimations'

interface CalendarFlipArchivesProps {
  onOpenEvent: (slug: string) => void
}

interface CalendarScheduleMeta {
  month: string
  day: string
  dayOfWeek: string
  year: string
  time: string
  venue: string
}

const EVENT_CALENDAR_DATES: Record<string, CalendarScheduleMeta> = {
  'event-1': {
    month: 'AUG',
    day: '14',
    dayOfWeek: 'FRIDAY',
    year: '2026',
    time: '10:00 AM – 01:00 PM',
    venue: 'CIT Main Auditorium',
  },
  'event-2': {
    month: 'SEP',
    day: '04',
    dayOfWeek: 'FRIDAY',
    year: '2026',
    time: '02:00 PM – 05:30 PM',
    venue: 'Computing Centre Labs',
  },
  'event-3': {
    month: 'SEP',
    day: '18',
    dayOfWeek: 'FRIDAY',
    year: '2026',
    time: '03:00 PM – 06:00 PM',
    venue: 'Auditorium Hall 2',
  },
  'event-4': {
    month: 'OCT',
    day: '09',
    dayOfWeek: 'FRIDAY',
    year: '2026',
    time: '09:30 AM – 04:30 PM',
    venue: 'CIT Coding Arena',
  },
  'event-5': {
    month: 'OCT',
    day: '23',
    dayOfWeek: 'FRIDAY',
    year: '2026',
    time: '02:30 PM – 05:00 PM',
    venue: 'MBA Seminar Hall',
  },
  'event-6': {
    month: 'NOV',
    day: '06',
    dayOfWeek: 'FRIDAY',
    year: '2026',
    time: '09:00 AM – 03:00 PM',
    venue: 'Software Systems Lab',
  },
}

function renderEventInteractiveSim(eventId: string) {
  switch (eventId) {
    case 'event-1':
      return <InaugurationEffect />
    case 'event-2':
      return <SkillIssuesEffect />
    case 'event-3':
      return <DsaDustedEffect />
    case 'event-4':
      return <DsaChallengeEffect />
    case 'event-5':
      return <PitchEffect />
    case 'event-6':
      return <GitDeploymentEffect />
    default:
      return <InaugurationEffect />
  }
}

export function CalendarFlipArchives({ onOpenEvent }: CalendarFlipArchivesProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flipDirection, setFlipDirection] = useState<'forward' | 'backward'>('forward')
  const [isFlipping, setIsFlipping] = useState(false)
  const [autoFlip, setAutoFlip] = useState(false)
  const [activeMediaTab, setActiveMediaTab] = useState<'photo' | 'sim'>('photo')
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const [isStoryExpanded, setIsStoryExpanded] = useState(false)

  const currentEvent: EventDetail = ORDERED_EVENTS[currentIndex]
  const currentSchedule = EVENT_CALENDAR_DATES[currentEvent.id] || EVENT_CALENDAR_DATES['event-1']
  const photos = useMemo(() => EVENT_PHOTOS[currentEvent.id] || [], [currentEvent.id])

  // Trigger 3D Calendar Page Flip
  const flipTo = useCallback(
    (targetIndex: number, direction?: 'forward' | 'backward') => {
      if (isFlipping || targetIndex === currentIndex) return
      const dir = direction || (targetIndex > currentIndex ? 'forward' : 'backward')
      setFlipDirection(dir)
      setIsFlipping(true)

      setTimeout(() => {
        setCurrentIndex(targetIndex)
        setActivePhotoIdx(0)
        setIsStoryExpanded(false)
        setTimeout(() => {
          setIsFlipping(false)
        }, 180)
      }, 260)
    },
    [isFlipping, currentIndex]
  )

  const flipNext = useCallback(() => {
    const nextIdx = (currentIndex + 1) % ORDERED_EVENTS.length
    flipTo(nextIdx, 'forward')
  }, [currentIndex, flipTo])

  const flipPrev = useCallback(() => {
    const prevIdx = (currentIndex - 1 + ORDERED_EVENTS.length) % ORDERED_EVENTS.length
    flipTo(prevIdx, 'backward')
  }, [currentIndex, flipTo])

  // Keyboard navigation (Left/Right or Up/Down arrows to flip calendar pages)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        flipNext()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        flipPrev()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [flipNext, flipPrev])

  // Auto-flip timer
  useEffect(() => {
    if (!autoFlip) return
    const timer = setInterval(() => {
      flipNext()
    }, 6000)
    return () => clearInterval(timer)
  }, [autoFlip, flipNext])

  return (
    <div className="w-full">
      {/* ── Section Title & Heading ─────────────────────────────────── */}
      <div className="section-head mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 rounded-full bg-lime border border-ink animate-pulse" />
            <span className="pixel text-xs text-ink md:text-sm font-bold">
              SDC CIT // OFFICIAL EVENT ARCHIVES
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-black uppercase md:text-5xl text-ink">
            Event Calendar Book<span className="text-pink">.</span>
          </h2>
          <p className="mt-2 max-w-2xl text-xs md:text-sm text-inkSoft leading-relaxed font-medium">
            Turn through our official physical desk calendar. Flip through chronological milestones,
            examine high-resolution campus galleries, and launch live event simulations.
          </p>
        </div>

        {/* Top Controls: Flip Keycaps & Auto-Flip Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAutoFlip((prev) => !prev)}
            className={clsx(
              'flex items-center gap-1.5 rounded-2xl border-2 border-ink px-3 py-1.5 font-display text-xs font-black uppercase transition-all shadow-hard',
              autoFlip ? 'bg-pink text-white' : 'bg-white text-ink hover:bg-lime'
            )}
            title="Auto-flip calendar pages every 6 seconds"
          >
            {autoFlip ? <Pause size={13} /> : <Play size={13} />}
            <span>{autoFlip ? 'Pause' : 'Auto Flip'}</span>
          </button>

          <div className="flex items-center gap-1 rounded-2xl border-2 border-ink bg-white p-1 shadow-hard">
            <button
              onClick={flipPrev}
              disabled={isFlipping}
              className="flex items-center gap-1 rounded-xl border border-ink bg-cream px-3 py-1.5 text-xs font-display font-black uppercase text-ink hover:bg-lime disabled:opacity-50 transition-all active:scale-90"
              title="Flip to previous event"
            >
              <ChevronLeft size={15} />
              <span className="hidden sm:inline">Flip Back</span>
            </button>
            <span className="font-mono text-xs font-black px-2 text-ink">
              0{currentIndex + 1}/06
            </span>
            <button
              onClick={flipNext}
              disabled={isFlipping}
              className="flex items-center gap-1 rounded-xl border border-ink bg-lime px-3 py-1.5 text-xs font-display font-black uppercase text-ink hover:bg-pink hover:text-white disabled:opacity-50 transition-all active:scale-90 shadow-[1px_1px_0px_#000]"
              title="Flip to next event"
            >
              <span className="hidden sm:inline">Next Page</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* ── 6 TACTILE CALENDAR MONTH / DATE TABS ─────────────────────── */}
      <div className="mb-6 flex flex-wrap items-center gap-2 overflow-x-auto pb-2">
        {ORDERED_EVENTS.map((ev, idx) => {
          const isCurrent = idx === currentIndex
          const meta = EVENT_CALENDAR_DATES[ev.id]
          return (
            <button
              key={ev.id}
              onClick={() => flipTo(idx)}
              className={clsx(
                'group flex items-center gap-2 rounded-2xl border-2 border-ink px-3.5 py-1.5 text-xs font-mono font-bold uppercase transition-all shadow-[2px_2px_0px_#000]',
                isCurrent
                  ? 'bg-ink text-lime shadow-hard -translate-y-1 scale-105'
                  : 'bg-white text-ink hover:bg-creamDeep hover:border-ink'
              )}
            >
              <span
                className={clsx(
                  'rounded px-1.5 py-0.5 text-[10px] font-black',
                  isCurrent ? 'bg-lime text-ink' : 'bg-pink/20 text-pink'
                )}
              >
                {meta.month} {meta.day}
              </span>
              <span className="font-display font-black">
                {ev.shortTitle.replace(/^\d+\.\s*/, '')}
              </span>
            </button>
          )
        })}
      </div>

      {/* ── REAL PHYSICAL DESK CALENDAR BINDER CONTAINER ──────────────── */}
      <div className="relative mx-auto max-w-5xl" style={{ perspective: 1800 }}>
        
        {/* Layered Stacked Sheets Backdrop (Gives 3D physical stacked paper depth) */}
        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[32px] border-3 border-ink bg-[#14121E]" />
        <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[32px] border-3 border-ink bg-[#FFE4F2]" />

        {/* Top Heavy Wood / Leather Hanging Binder Bar with Brass Rings */}
        <div className="relative z-20 rounded-t-[32px] border-3 border-ink bg-[#181824] px-6 py-4 text-cream shadow-md">
          {/* Subtle brushed metal / carbon texture */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#CFFF5E_1px,transparent_1px)] [background-size:12px_12px] rounded-t-[30px]" />

          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-lime bg-ink text-lime shadow-[2px_2px_0px_#CFFF5E]">
                <CalendarIcon size={16} />
              </div>
              <div>
                <span className="pixel text-[11px] font-bold text-lime tracking-wide">
                  SDC CIT OFFICIAL DESK CALENDAR
                </span>
                <span className="hidden sm:inline-block ml-2 text-[10px] font-mono text-zinc-400">
                  {'// ACADEMIC TERM 2026–27'}
                </span>
              </div>
            </div>

            {/* 4 Large Metallic Binder Rings spanning the hinge */}
            <div className="hidden sm:flex items-center gap-10 absolute left-1/2 -translate-x-1/2 -top-1">
              {[0, 1, 2, 3].map((ring) => (
                <div key={ring} className="relative flex flex-col items-center">
                  {/* Brass / Silver Curved Ring */}
                  <div className="h-7 w-3.5 rounded-full border-2 border-ink bg-gradient-to-b from-amber-100 via-amber-400 to-amber-600 shadow-lg" />
                  {/* Ring Hole Shadow Punch */}
                  <div className="h-2 w-2.5 rounded-full bg-black/70 -mt-1.5" />
                </div>
              ))}
            </div>

            {/* Flip hint chip */}
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-lime/40 bg-lime/10 px-3 py-1 font-mono text-xs font-black text-lime">
                SHEET 0{currentIndex + 1} OF 06
              </span>
            </div>
          </div>
        </div>

        {/* ── FLIPPING CALENDAR SHEET ─────────────────────────────────── */}
        <div
          className={clsx(
            'relative z-10 rounded-b-[32px] border-x-3 border-b-3 border-ink bg-white shadow-hard transition-all duration-300 overflow-hidden',
            isFlipping &&
              (flipDirection === 'forward'
                ? 'animate-calendar-sheet-flip-forward'
                : 'animate-calendar-sheet-flip-backward'),
            !isFlipping && 'animate-calendar-sheet-settle'
          )}
        >
          {/* Perforated tear line below binder rings */}
          <div className="h-3 w-full bg-[repeating-linear-gradient(90deg,#000,#000_6px,transparent_6px,transparent_12px)] opacity-15" />

          <div className="p-6 md:p-8">
            {/* ── TOP HEADER BAND: The Giant Date Stamp & Meta ────────── */}
            <div className="flex flex-wrap items-start justify-between gap-5 pb-6 border-b-2 border-ink">
              
              {/* Left Title, Category & Tagline */}
              <div className="flex-1 min-w-[280px]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-ink px-3 py-1 font-mono text-xs font-black text-lime shadow-[2px_2px_0px_#CFFF5E]">
                    <Sparkles size={11} className="text-lime" />
                    EVENT 0{currentEvent.order} OF 06
                  </span>
                  <span className="rounded-full border-2 border-ink bg-pink px-3 py-1 font-mono text-xs font-black uppercase text-white shadow-[1px_1px_0px_#000]">
                    {currentEvent.category}
                  </span>
                  <span className="rounded-full border border-ink/40 bg-creamDeep px-3 py-1 font-mono text-[11px] font-bold text-inkSoft">
                    {currentEvent.badge}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl md:text-4xl font-black uppercase text-ink leading-tight">
                  {currentEvent.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs md:text-sm font-bold text-pink">
                  ⚡ {currentEvent.tagline}
                </p>
              </div>

              {/* Right: Giant Desk Calendar Block Date Stamp */}
              <div className="shrink-0 rounded-2xl border-3 border-ink bg-cream shadow-hard overflow-hidden text-center min-w-[110px]">
                <div className="border-b-2 border-ink bg-ink px-4 py-1.5 text-white font-display text-xs font-black uppercase tracking-widest">
                  {currentSchedule.month}
                </div>
                <div className="px-4 py-2 bg-white">
                  <span className="font-display text-4xl md:text-5xl font-black text-ink leading-none block">
                    {currentSchedule.day}
                  </span>
                  <span className="font-mono text-[10px] font-black text-inkSoft uppercase tracking-wider block mt-1">
                    {currentSchedule.dayOfWeek}
                  </span>
                </div>
                <div className="border-t border-ink/20 bg-cream py-1 font-mono text-[9px] font-bold text-inkSoft">
                  {currentSchedule.year}
                </div>
              </div>
            </div>

            {/* ── 2-COLUMN MAIN CONTENT STAGE ─────────────────────────── */}
            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              
              {/* LEFT COLUMN: Media Hub (Photos vs Live Simulator) & Specs */}
              <div className="lg:col-span-6 space-y-5">
                
                {/* Media Switcher Tab: Photos or Interactive Simulation */}
                <div className="rounded-2xl border-2 border-ink bg-white p-3 shadow-hard">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-ink/10">
                    <span className="pixel text-[9px] text-inkSoft uppercase font-bold">
                      EVENT MEDIA HUB:
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setActiveMediaTab('photo')}
                        className={clsx(
                          'flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-display font-black uppercase transition-all',
                          activeMediaTab === 'photo'
                            ? 'bg-ink text-lime border border-ink shadow-[1px_1px_0px_#000]'
                            : 'text-inkSoft hover:bg-cream'
                        )}
                      >
                        <ImageIcon size={12} />
                        <span>Photos ({photos.length})</span>
                      </button>
                      <button
                        onClick={() => setActiveMediaTab('sim')}
                        className={clsx(
                          'flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-display font-black uppercase transition-all',
                          activeMediaTab === 'sim'
                            ? 'bg-ink text-lime border border-ink shadow-[1px_1px_0px_#000]'
                            : 'text-inkSoft hover:bg-cream'
                        )}
                      >
                        <Zap size={12} />
                        <span>Live Sim</span>
                      </button>
                    </div>
                  </div>

                  {/* Active Media Container */}
                  {activeMediaTab === 'photo' ? (
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-ink bg-ink">
                        {photos.length > 0 ? (
                          <img
                            src={photos[activePhotoIdx]}
                            alt={`${currentEvent.title} photo ${activePhotoIdx + 1}`}
                            className="h-full w-full object-cover transition-all duration-300"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs font-mono text-zinc-400">
                            Archival Photo Ready
                          </div>
                        )}
                      </div>

                      {/* Photo Thumbnail Strip */}
                      {photos.length > 1 && (
                        <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
                          {photos.slice(0, 7).map((p, pIdx) => (
                            <button
                              key={pIdx}
                              onClick={() => setActivePhotoIdx(pIdx)}
                              className={clsx(
                                'h-10 w-14 shrink-0 rounded-lg overflow-hidden border transition-all',
                                activePhotoIdx === pIdx
                                  ? 'border-2 border-ink shadow-[2px_2px_0px_#CFFF5E] scale-105'
                                  : 'border-ink/30 opacity-70 hover:opacity-100'
                              )}
                            >
                              <img src={p} alt="thumb" className="h-full w-full object-cover" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-ink bg-ink">
                      {renderEventInteractiveSim(currentEvent.id)}
                    </div>
                  )}
                </div>

                {/* Event Schedule Specs Card */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="rounded-xl border-2 border-ink bg-cream p-2.5 shadow-[2px_2px_0px_#000]">
                    <div className="flex items-center gap-1.5 text-peri">
                      <Clock size={13} />
                      <span className="pixel text-[7px] text-inkSoft uppercase">SESSION TIME</span>
                    </div>
                    <p className="mt-1 font-mono text-xs font-black text-ink">
                      {currentSchedule.time}
                    </p>
                  </div>

                  <div className="rounded-xl border-2 border-ink bg-cream p-2.5 shadow-[2px_2px_0px_#000]">
                    <div className="flex items-center gap-1.5 text-pink">
                      <MapPin size={13} />
                      <span className="pixel text-[7px] text-inkSoft uppercase">CAMPUS VENUE</span>
                    </div>
                    <p className="mt-1 font-mono text-xs font-black text-ink">
                      {currentSchedule.venue}
                    </p>
                  </div>

                  <div className="rounded-xl border-2 border-ink bg-cream p-2.5 shadow-[2px_2px_0px_#000]">
                    <div className="flex items-center gap-1.5 text-emerald-800">
                      <User size={13} />
                      <span className="pixel text-[7px] text-inkSoft uppercase">SPEAKER / LEAD</span>
                    </div>
                    <p className="mt-1 font-mono text-xs font-bold text-ink line-clamp-1">
                      {currentEvent.speakersOrLead}
                    </p>
                  </div>
                </div>

                {/* Primary CTA: Launch Dedicated Event Story */}
                <button
                  onClick={() => onOpenEvent(currentEvent.slug)}
                  className="w-full group flex items-center justify-center gap-2 rounded-xl border-2 border-ink bg-lime px-6 py-3 font-display text-sm font-black uppercase text-ink shadow-hard hover:bg-pink hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  <Sparkles size={15} />
                  <span>Open Dedicated Event Page & Simulator</span>
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* RIGHT COLUMN: Full Story, Key Highlights & Stats */}
              <div className="lg:col-span-6 space-y-5">
                
                {/* Event Overview & Full Story */}
                <div className="rounded-2xl border-2 border-ink bg-white p-4 md:p-5 shadow-hard">
                  <span className="pixel text-[9px] text-ink uppercase flex items-center gap-1.5 mb-2 font-bold">
                    <Award size={13} className="text-pink" />
                    EVENT OVERVIEW &amp; STORY:
                  </span>
                  
                  <p className="text-xs md:text-sm text-ink leading-relaxed font-medium">
                    {currentEvent.description}
                  </p>

                  {/* Expandable full story paragraphs */}
                  {isStoryExpanded && (
                    <div className="mt-3 pt-3 border-t border-ink/10 space-y-2.5 animate-fadeIn">
                      {currentEvent.fullStory.map((para, pIdx) => (
                        <p key={pIdx} className="text-xs text-inkSoft leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => setIsStoryExpanded((prev) => !prev)}
                    className="mt-3 flex items-center gap-1 font-mono text-xs font-bold text-pink hover:underline"
                  >
                    <span>{isStoryExpanded ? 'Collapse Story' : 'Read Full Event Breakdown'}</span>
                    {isStoryExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>

                {/* Key Takeaways & Highlights */}
                <div className="rounded-2xl border-2 border-ink bg-[#FFFDF7] p-4 md:p-5 shadow-hard">
                  <span className="pixel text-[9px] text-ink uppercase flex items-center gap-1.5 mb-3 font-bold">
                    <CheckCircle2 size={13} className="text-lime-700" />
                    KEY MILESTONES &amp; TAKEAWAYS:
                  </span>
                  
                  <ul className="space-y-2">
                    {currentEvent.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs text-ink">
                        <CheckCircle2 size={14} className="shrink-0 text-lime-700 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stats Chips Row */}
                <div className="grid grid-cols-3 gap-2">
                  {currentEvent.stats.map((stat, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-xl border-2 border-ink bg-creamDeep p-2 text-center shadow-[1px_1px_0px_#000]"
                    >
                      <span className="pixel text-[7px] text-inkSoft uppercase block">
                        {stat.label}
                      </span>
                      <span className="font-mono text-xs font-black text-ink block mt-0.5 truncate">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ── FOOTER PAGE-TURN CONTROLS ───────────────────────────── */}
            <div className="mt-8 pt-5 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={flipPrev}
                disabled={isFlipping}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-white px-4 py-2 font-display text-xs font-black uppercase text-ink shadow-[2px_2px_0px_#000] hover:bg-creamDeep active:scale-95 transition-all disabled:opacity-50"
              >
                <ChevronLeft size={16} />
                <span>⟵ Flip Back (Previous Page)</span>
              </button>

              <span className="pixel text-[9px] text-inkSoft uppercase">
                SDC OFFICIAL CHRONOLOGICAL ARCHIVE // 2026–27
              </span>

              <button
                onClick={flipNext}
                disabled={isFlipping}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-lime px-4 py-2 font-display text-xs font-black uppercase text-ink shadow-[2px_2px_0px_#000] hover:bg-pink hover:text-white active:scale-95 transition-all disabled:opacity-50"
              >
                <span>Flip to Next Event (0{((currentIndex + 1) % 6) + 1}) ⟶</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default CalendarFlipArchives
