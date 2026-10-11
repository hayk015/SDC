"use client";
import { useState, useRef } from 'react'
import clsx from 'clsx'
import {
  Calendar,
  Sparkles,
  ChevronDown,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Filter,
} from 'lucide-react'
import { ORDERED_EVENTS, EventDetail } from '../../data/eventsData'
import {
  InaugurationEffect,
  SkillIssuesEffect,
  DsaDustedEffect,
  DsaChallengeEffect,
  PitchEffect,
  GitDeploymentEffect,
} from './EventAnimations'

import { EVENT_PHOTOS } from '../../data/eventPhotos'
import { useNavigation } from '../../context/NavigationContext'
import { EventImageEffect, EventEffectType } from './EventImageEffect'

function getEffectTypeForEvent(eventId: string): EventEffectType {
  switch (eventId) {
    case 'event-1':
      return 'inauguration'
    case 'event-2':
      return 'skill-issues'
    case 'event-3':
      return 'dsa-dusted'
    case 'event-4':
      return 'dsa-challenge'
    case 'event-5':
      return 'how-to-pitch'
    case 'event-6':
      return 'git-deploy'
    default:
      return 'inauguration'
  }
}

export function OrderedEventsShowcase() {
  const [viewMode, setViewMode] = useState<'timeline' | 'stepper'>('timeline')
  const [activeStepIndex, setActiveStepIndex] = useState(0)
  const [expandedStory, setExpandedStory] = useState<Record<string, boolean>>({
    'event-1': false,
    'event-2': false,
    'event-3': false,
    'event-4': false,
    'event-5': false,
    'event-6': false,
  })
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const eventRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const scrollToEvent = (id: string, index: number) => {
    setActiveStepIndex(index)
    if (viewMode === 'timeline') {
      const el = eventRefs.current[id]
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  const toggleStory = (id: string) => {
    setExpandedStory((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredEvents =
    selectedCategory === 'all'
      ? ORDERED_EVENTS
      : ORDERED_EVENTS.filter((e) => e.category.toLowerCase() === selectedCategory.toLowerCase())

  return (
    <section id="ordered-events" className="scroll-mt-20 border-t-2 border-ink bg-cream px-6 py-12 md:px-10 md:py-20">
      {/* Section Header */}
      <div className="section-head mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 rounded-full bg-lime border border-ink animate-pulse" />
            <span className="pixel text-xs text-ink md:text-sm">
              SDC CIT // OFFICIAL EVENT ARCHIVES
            </span>
          </div>
          <h2 className="h2 mt-2 font-display text-3xl font-black uppercase md:text-5xl">
            Club Events &amp; Workshops<span className="text-pink">.</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink md:text-base">
            Arranged chronologically from official inception to technical mastery. Every event is packed with hands-on practice, peer mentoring, and interactive milestones.
          </p>
        </div>

        {/* View Toggle Pill & Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-full border-2 border-ink bg-creamDeep p-1 shadow-hard-soft">
            {(['all', 'Ceremony', 'Competition', 'Workshop', 'Seminar'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={clsx(
                  'rounded-full px-3 py-1 font-mono text-xs font-bold uppercase transition-all',
                  selectedCategory === cat
                    ? 'bg-lime text-ink border border-ink shadow-[1px_1px_0px_#000]'
                    : 'text-inkSoft hover:text-ink'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-full border-2 border-ink bg-creamDeep p-1 shadow-hard-soft">
            <button
              onClick={() => setViewMode('timeline')}
              className={clsx(
                'rounded-full px-4 py-1.5 font-mono text-xs font-bold uppercase transition-all',
                viewMode === 'timeline'
                  ? 'bg-lime text-ink border-2 border-ink shadow-[2px_2px_0px_#000]'
                  : 'text-inkSoft hover:text-ink'
              )}
            >
              All 6 Timeline
            </button>
            <button
              onClick={() => setViewMode('stepper')}
              className={clsx(
                'rounded-full px-4 py-1.5 font-mono text-xs font-bold uppercase transition-all',
                viewMode === 'stepper'
                  ? 'bg-lime text-ink border-2 border-ink shadow-[2px_2px_0px_#000]'
                  : 'text-inkSoft hover:text-ink'
              )}
            >
              Step Focus
            </button>
          </div>
        </div>
      </div>

      {/* Sequential Event Quick-Nav Bar */}
      <div className="mb-10 overflow-x-auto pb-3">
        <div className="flex min-w-max items-center gap-2 rounded-2xl border-2 border-ink bg-creamDeep p-2 shadow-hard">
          <span className="pixel px-2 text-[10px] text-ink uppercase flex items-center gap-1">
            <Filter size={11} />
            <span>Order (1–6):</span>
          </span>
          {ORDERED_EVENTS.map((event, index) => {
            const isActive = activeStepIndex === index
            return (
              <button
                key={event.id}
                onClick={() => scrollToEvent(event.id, index)}
                className={clsx(
                  'flex items-center gap-2 rounded-xl border-2 border-ink px-3 py-2 text-xs font-bold transition-all',
                  isActive
                    ? 'bg-lime text-ink shadow-[2px_2px_0px_#000] scale-105'
                    : 'bg-cream text-inkSoft hover:bg-white hover:text-ink'
                )}
              >
                <span className="pixel text-[9px] rounded-full border border-ink bg-white px-1.5 py-0.5">
                  0{event.order}
                </span>
                <span className="truncate font-display">{event.title.split(' ')[0]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mode 1: Step-by-Step Focus View */}
      {viewMode === 'stepper' && (
        <div className="mx-auto max-w-5xl">
          {/* Stepper Header Navigation */}
          <div className="mb-6 flex items-center justify-between rounded-2xl border-2 border-ink bg-sky p-4 shadow-hard">
            <button
              onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeStepIndex === 0}
              className="flex items-center gap-1 rounded-xl border-2 border-ink bg-cream px-3 py-1.5 font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_#000] disabled:opacity-40 disabled:shadow-none"
            >
              <ArrowLeft size={14} />
              <span>Previous</span>
            </button>

            <div className="text-center">
              <span className="pixel text-[10px] text-ink">
                EVENT {activeStepIndex + 1} OF {ORDERED_EVENTS.length}
              </span>
              <div className="font-display text-sm font-black uppercase text-ink">
                {ORDERED_EVENTS[activeStepIndex].title}
              </div>
            </div>

            <button
              onClick={() =>
                setActiveStepIndex((prev) => Math.min(ORDERED_EVENTS.length - 1, prev + 1))
              }
              disabled={activeStepIndex === ORDERED_EVENTS.length - 1}
              className="flex items-center gap-1 rounded-xl border-2 border-ink bg-lime px-3 py-1.5 font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_#000] disabled:opacity-40 disabled:shadow-none"
            >
              <span>Next</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Render Active Event Card */}
          <EventCardItem
            event={ORDERED_EVENTS[activeStepIndex]}
            index={activeStepIndex}
            isExpanded={expandedStory[ORDERED_EVENTS[activeStepIndex].id]}
            onToggleExpand={() => toggleStory(ORDERED_EVENTS[activeStepIndex].id)}
            photoUrl={EVENT_PHOTOS[ORDERED_EVENTS[activeStepIndex].id]}
          />
        </div>
      )}

      {/* Mode 2: Full Chronological Timeline View (All 6 in exact order) */}
      {viewMode === 'timeline' && (
        <div className="relative mx-auto max-w-5xl space-y-12">
          {/* Connecting Vertical Timeline Spine (Desktop) */}
          <div className="pointer-events-none absolute left-8 top-12 bottom-12 hidden w-1 bg-ink/20 lg:block" />

          {filteredEvents.map((event, index) => (
            <div
              key={event.id}
              ref={(el) => {
                eventRefs.current[event.id] = el
              }}
              className="relative"
              data-event-id={event.id}
            >
              <EventCardItem
                event={event}
                index={index}
                isExpanded={expandedStory[event.id]}
                onToggleExpand={() => toggleStory(event.id)}
                photoUrl={EVENT_PHOTOS[event.id]}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

interface EventCardItemProps {
  event: EventDetail
  index: number
  isExpanded: boolean
  onToggleExpand: () => void
  photoUrl?: string[]
}

function EventCardItem({
  event,
  index,
  isExpanded,
  onToggleExpand,
  photoUrl,
}: EventCardItemProps) {
  const { openEvent } = useNavigation()
  // Render specific animation effect widget based on event order
  const renderAnimationWidget = () => {
    switch (event.order) {
      case 1:
        return <InaugurationEffect />
      case 2:
        return <SkillIssuesEffect />
      case 3:
        return <DsaDustedEffect />
      case 4:
        return <DsaChallengeEffect />
      case 5:
        return <PitchEffect />
      case 6:
        return <GitDeploymentEffect />
      default:
        return null
    }
  }

  return (
    <article
      className={clsx(
        'relative overflow-hidden rounded-[36px] border-[3px] border-ink bg-cream p-6 md:p-8 shadow-hard transition-all duration-300 card-hover',
        `stagger-${(index % 3) + 1}`
      )}
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Step Number Badge */}
          <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-ink px-3.5 py-1 text-xs font-black text-lime shadow-[2px_2px_0px_#CFFF5E]">
            <span className="pixel text-[11px]">0{event.order}</span>
          </span>

          {/* Category Chip */}
          <span className="rounded-full border-2 border-ink bg-creamDeep px-3 py-1 font-mono text-xs font-bold uppercase text-ink">
            {event.category}
          </span>

          {/* Badge */}
          <span
            className={clsx(
              'rounded-full border-2 border-ink px-3 py-1 font-mono text-[11px] font-black uppercase text-ink',
              event.accentColor.badgeBg
            )}
          >
            {event.badge}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-ink" />
          <span className="font-mono text-xs font-black uppercase tracking-wider text-ink">
            {event.dateLabel}
          </span>
        </div>
      </div>

      {/* Main Grid: Details on Left, Interactive Animation & Media on Right */}
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr] items-start">
        {/* Left Column: Full Editorial Details */}
        <div>
          <h3 className="font-display text-2xl font-black uppercase leading-tight tracking-tight text-ink md:text-3xl">
            {event.title}
          </h3>

          <p className="mt-1 text-xs font-bold uppercase tracking-wider text-peri">
            {event.tagline}
          </p>

          <p className="mt-4 text-base font-normal leading-relaxed text-inkSoft">
            {event.description}
          </p>

          {/* Speaker / Lead Highlight Box */}
          <div className="mt-5 rounded-2xl border-2 border-ink bg-creamDeep p-4">
            <div className="flex items-center gap-2">
              <Users size={16} className="text-ink" />
              <span className="pixel text-[9px] uppercase text-ink">SPEAKER / LEAD</span>
            </div>
            <div className="mt-1 font-display text-base font-black text-ink">
              {event.speakersOrLead}
            </div>
            <div className="text-xs font-medium text-inkSoft">{event.affiliation}</div>
          </div>

          {/* Stats Chips */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {event.stats.map((s, i) => (
              <div
                key={i}
                className="rounded-xl border border-ink bg-white p-2.5 text-center shadow-[2px_2px_0px_#000]"
              >
                <div className="font-display text-xs font-black uppercase text-ink">
                  {s.value}
                </div>
                <div className="pixel mt-0.5 text-[8px] text-inkSoft/70 uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Key Highlights Accordion */}
          <div className="mt-6">
            <div className="flex items-center justify-between border-t-2 border-ink pt-4">
              <span className="pixel text-xs text-ink uppercase">Key Highlights</span>
              <span className="rounded-full border border-ink bg-lime px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                {event.highlights.length} Points
              </span>
            </div>

            <ul className="mt-3 space-y-2">
              {event.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-ink md:text-sm">
                  <CheckCircle2 size={16} className="shrink-0 text-peri mt-0.5" />
                  <span className="leading-snug">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outcome Note */}
          <div className="mt-6 rounded-2xl border-2 border-ink bg-lime/30 p-4">
            <div className="flex items-center gap-2">
              <Award size={16} className="text-ink" />
              <span className="pixel text-[9px] uppercase text-ink">EVENT OUTCOME</span>
            </div>
            <p className="mt-1 text-xs font-medium leading-relaxed text-ink md:text-sm">
              {event.outcome}
            </p>
          </div>

          {/* Actions: View Dedicated Event Page & Expand Full Narrative Button */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => openEvent(event.slug)}
              className="group inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-lime px-4 py-2 font-display text-xs font-black uppercase text-ink shadow-[2px_2px_0px_#000] hover:bg-pink hover:translate-x-0.5 transition-all"
            >
              <span>View Dedicated Event Page</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onToggleExpand}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-ink bg-white px-4 py-2 font-mono text-xs font-bold text-ink shadow-[2px_2px_0px_#000] hover:bg-creamDeep active:translate-y-0.5"
            >
              <span>{isExpanded ? 'Hide Story' : 'Read Full Story'}</span>
              <ChevronDown
                size={14}
                className={clsx('transition-transform duration-200', isExpanded && 'rotate-180')}
              />
            </button>
          </div>

          {isExpanded && (
            <div className="mt-4 space-y-3 rounded-2xl border-2 border-ink bg-white p-5 shadow-hard-soft animate-fadeIn">
              <span className="pixel text-[10px] text-ink uppercase">Full Archival Story</span>
              {event.fullStory.map((para, pIndex) => (
                <p key={pIndex} className="text-xs leading-relaxed text-ink md:text-sm">
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: React Animation / Effects Widget + Photo Gallery */}
        <div className="space-y-6">
          {/* Dedicated React Animation Widget for this event */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="pixel text-[9px] text-inkSoft uppercase">
                INTERACTIVE REACT EFFECT // EVENT #{event.order}
              </span>
              <span className="flex items-center gap-1 font-mono text-[10px] font-bold text-peri">
                <Sparkles size={11} />
                <span>Interactive</span>
              </span>
            </div>
            {renderAnimationWidget()}
          </div>

          {/* Event Photo Gallery (if available) */}
          {photoUrl && photoUrl.length > 0 && (
            <EventPhotoGallery
              photos={photoUrl}
              eventTitle={event.title}
              eventId={event.id}
            />
          )}
        </div>
      </div>
    </article>
  )
}

// ─── Photo Gallery Component ──────────────────────────────────────────────────
function EventPhotoGallery({
  photos,
  eventTitle,
  eventId,
}: {
  photos: string[];
  eventTitle: string;
  eventId: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const prev = () => setCurrentIndex((i) => (i === 0 ? photos.length - 1 : i - 1))
  const next = () => setCurrentIndex((i) => (i === photos.length - 1 ? 0 : i + 1))
  const effectType = getEffectTypeForEvent(eventId)

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-hard-soft">
      {/* Interactive Image Area with Event-Specific Effect */}
      <div className="relative">
        <EventImageEffect
          type={effectType}
          imageSrc={photos[currentIndex]}
          alt={`${eventTitle} – photo ${currentIndex + 1}`}
          aspectRatio="video"
          className="border-0 rounded-none shadow-none"
        >
          {/* Prev / Next buttons */}
          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  prev()
                }}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-cream/90 shadow-[2px_2px_0px_#000] hover:bg-white transition-all pointer-events-auto"
              >
                <ArrowLeft size={14} className="text-ink" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  next()
                }}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-cream/90 shadow-[2px_2px_0px_#000] hover:bg-white transition-all pointer-events-auto"
              >
                <ArrowRight size={14} className="text-ink" />
              </button>
            </>
          )}

          {/* Count badge */}
          <div className="absolute bottom-2 right-2 rounded-lg border border-ink bg-ink/80 px-2.5 py-1 backdrop-blur-sm z-10 pointer-events-none">
            <span className="pixel text-[8px] text-lime uppercase">
              {currentIndex + 1} / {photos.length}
            </span>
          </div>
        </EventImageEffect>
      </div>

      {/* Dot indicators */}
      {photos.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 px-3 py-2 border-t border-ink/10">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={clsx(
                'rounded-full border border-ink transition-all',
                i === currentIndex ? 'w-4 h-2 bg-ink' : 'w-2 h-2 bg-ink/30 hover:bg-ink/60'
              )}
            />
          ))}
        </div>
      )}

      <div className="border-t border-ink p-3 text-[11px] font-medium text-inkSoft">
        Captured during live session at Coimbatore Institute of Technology
      </div>
    </div>
  )
}
