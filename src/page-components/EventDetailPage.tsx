"use client";
import { useState } from 'react'
import clsx from 'clsx'
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Award,
  CheckCircle2,
  Maximize2,
  BookOpen,
  LayoutGrid,
  Layers,
  Grid3x3,
} from 'lucide-react'
import { useNavigation } from '../context/NavigationContext'
import { ORDERED_EVENTS, EventDetail } from '../data/eventsData'
import { EVENT_PHOTOS } from '../data/eventPhotos'
import {
  InaugurationEffect,
  SkillIssuesEffect,
  DsaDustedEffect,
  DsaChallengeEffect,
  PitchEffect,
  GitDeploymentEffect,
} from '../components/events/EventAnimations'
import { BorderBeam } from '../components/ui/BorderBeam'
import { ShinyText } from '../components/ui/ShinyText'
import { ImageLightbox } from '../components/ui/ImageLightbox'
import { EventImageEffect, EventEffectType } from '../components/events/EventImageEffect'

import ChromaGrid from '../components/ui/ChromaGrid';
import Masonry from '../components/ui/Masonry';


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

interface EventDetailPageProps {
  slug: string
}

export function EventDetailPage({ slug }: EventDetailPageProps) {
  const { openEvent, closeEvent } = useNavigation()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [galleryView, setGalleryView] = useState<'grid' | 'masonry' | 'chroma'>('chroma')

  // Locate the matching event from ORDERED_EVENTS
  const eventIndex = ORDERED_EVENTS.findIndex(
    (e) => (slug && e.slug.toLowerCase() === slug.toLowerCase()) || e.id === slug
  )
  const event: EventDetail = eventIndex !== -1 ? ORDERED_EVENTS[eventIndex] : ORDERED_EVENTS[0]
  const prevEvent = eventIndex > 0 ? ORDERED_EVENTS[eventIndex - 1] : null
  const nextEvent = eventIndex < ORDERED_EVENTS.length - 1 ? ORDERED_EVENTS[eventIndex + 1] : null

  const photos = EVENT_PHOTOS[event.id] || []

  // Interactive component dispatcher
  const renderInteractiveComponent = () => {
    switch (event.id) {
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
        return null
    }
  }

  const categoryBadgeColors: Record<string, string> = {
    Ceremony: 'bg-pink text-ink',
    Competition: 'bg-[#ABDAFC] text-ink',
    Workshop: 'bg-lime text-ink',
    Seminar: 'bg-[#AEADFF] text-ink',
  }

  return (
    <div className="bg-cream min-h-screen">
      {/* ───────────────────────────────────────────────────────────────────────
          Top Navigation Bar & Breadcrumb
      ─────────────────────────────────────────────────────────────────────── */}
      <div className="border-b-2 border-ink bg-creamDeep px-6 py-4 md:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <button
            onClick={closeEvent}
            className="group flex items-center gap-2 rounded-xl border-2 border-ink bg-cream px-3.5 py-1.5 font-display text-xs font-black uppercase text-ink shadow-[2px_2px_0px_#000] hover:bg-lime hover:translate-y-[-1px] transition-all"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            <span>All Events</span>
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <span className="pixel text-[9px] text-inkSoft">SDC CIT</span>
            <span className="text-inkSoft">/</span>
            <span className="pixel text-[9px] text-inkSoft">EVENTS</span>
            <span className="text-inkSoft">/</span>
            <span className="pixel text-[9px] text-ink font-bold">{event.shortTitle}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-ink bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-ink">
              #{event.order} of {ORDERED_EVENTS.length}
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-16 space-y-12">
        {/* ───────────────────────────────────────────────────────────────────────
            1. Hero Card with Magic UI BorderBeam & Rich Metadata
        ─────────────────────────────────────────────────────────────────────── */}
        <section className="relative rounded-[32px] border-[3px] border-ink bg-[#FFFCEB] p-6 md:p-10 shadow-hard overflow-hidden">
          <BorderBeam size={280} duration={14} colorFrom="#CFFF5E" colorTo="#FE98F4" />

          {/* Top badges row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink/10 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-3 py-1 font-mono text-xs font-black text-lime shadow-[2px_2px_0px_#CFFF5E]">
                <span className="pixel text-[10px]">EVENT 0{event.order}</span>
              </span>
              <span
                className={clsx(
                  'rounded-full border border-ink px-3 py-1 font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_#000]',
                  categoryBadgeColors[event.category] || 'bg-lime text-ink'
                )}
              >
                {event.category}
              </span>
              <span className="rounded-full border border-ink/20 bg-creamDeep px-3 py-1 font-mono text-xs font-bold text-inkSoft">
                {event.dateLabel}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <ShinyText className="pixel text-[9px] font-bold text-ink tracking-wider bg-ink/5 px-2.5 py-1 rounded-md border border-ink/10">
                {event.badge}
              </ShinyText>
            </div>
          </div>

          {/* Title & Tagline */}
          <div className="mt-6 space-y-3">
            <h1 className="font-display text-3xl font-black uppercase leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-5xl">
              {event.title}
              <span className="text-pink">.</span>
            </h1>
            <p className="max-w-3xl text-base font-semibold leading-relaxed text-peri md:text-lg">
              {event.tagline}
            </p>
          </div>

          {/* Speakers / Leads & Stats */}
          <div className="mt-8 grid gap-4 border-t-2 border-ink/10 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border-2 border-ink bg-cream p-4 shadow-[3px_3px_0px_#000]">
              <span className="pixel text-[8px] text-inkSoft uppercase tracking-wider">
                SPEAKER / LEAD
              </span>
              <p className="mt-1 font-display text-sm font-black text-ink">{event.speakersOrLead}</p>
              <p className="text-xs text-inkSoft mt-0.5">{event.affiliation}</p>
            </div>

            {event.stats.map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl border-2 border-ink bg-white p-4 shadow-[3px_3px_0px_#000]"
              >
                <span className="pixel text-[8px] text-inkSoft uppercase tracking-wider">
                  {stat.label}
                </span>
                <p className="mt-1 font-display text-base font-black text-ink truncate">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────
            2. Interactive Live Simulation & Effect Component
        ─────────────────────────────────────────────────────────────────────── */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 rounded-full bg-lime border border-ink animate-pulse" />
              <span className="pixel text-xs text-ink font-bold">LIVE EVENT SIMULATOR</span>
            </div>
            <span className="font-mono text-xs text-inkSoft">Interactive experience</span>
          </div>

          <div className="rounded-[28px] border-2 border-ink bg-white p-2 shadow-hard overflow-hidden">
            {renderInteractiveComponent()}
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────
            3. Photo Gallery with Magic UI Spotlight & React Bits 3D Tilt
        ─────────────────────────────────────────────────────────────────────── */}
        {photos.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="pixel text-xs text-ink md:text-sm">
                    EVENT ARCHIVE // {photos.length} HIGH-RES PHOTOS
                  </span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-black uppercase text-ink md:text-3xl">
                  Captured Moments<span className="text-pink">.</span>
                </h2>
                <p className="text-xs text-inkSoft md:text-sm mt-1">
                  Browse in <strong>ChromaGrid</strong>, <strong>Masonry</strong>, or <strong>Grid</strong> view. Click any photo to open full-screen lightbox.
                </p>
              </div>

              {/* Gallery view switcher */}
              <div className="flex items-center gap-2 rounded-2xl border-2 border-ink bg-creamDeep p-1.5 shadow-hard">
                <button
                  type="button"
                  title="ChromaGrid view"
                  onClick={() => setGalleryView('chroma')}
                  className={clsx(
                    'flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide transition-all',
                    galleryView === 'chroma'
                      ? 'border-ink bg-ink text-lime shadow-[2px_2px_0_#CFFF5E]'
                      : 'border-transparent bg-transparent text-inkSoft hover:bg-cream hover:text-ink'
                  )}
                >
                  <Grid3x3 size={13} />
                  <span className="hidden sm:inline">Chroma</span>
                </button>
                <button
                  type="button"
                  title="Masonry view"
                  onClick={() => setGalleryView('masonry')}
                  className={clsx(
                    'flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide transition-all',
                    galleryView === 'masonry'
                      ? 'border-ink bg-lime text-ink shadow-[2px_2px_0_#000]'
                      : 'border-transparent bg-transparent text-inkSoft hover:bg-cream hover:text-ink'
                  )}
                >
                  <Layers size={13} />
                  <span className="hidden sm:inline">Masonry</span>
                </button>
                <button
                  type="button"
                  title="Grid view"
                  onClick={() => setGalleryView('grid')}
                  className={clsx(
                    'flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide transition-all',
                    galleryView === 'grid'
                      ? 'border-ink bg-pink text-cream shadow-[2px_2px_0_#000]'
                      : 'border-transparent bg-transparent text-inkSoft hover:bg-cream hover:text-ink'
                  )}
                >
                  <LayoutGrid size={13} />
                  <span className="hidden sm:inline">Grid</span>
                </button>
                <span className="day-chip ml-1">
                  <Sparkles size={12} className="text-lime" />
                  <span className="pixel text-[8px]">{photos.length}</span>
                </span>
              </div>
            </div>

            {galleryView === 'masonry' && (
                <div className="w-full relative bg-cream rounded-2xl overflow-hidden border-2 border-ink mt-6" style={{ minHeight: '600px' }}>
                  <Masonry
                    items={photos.map((photo, i) => ({
                      id: i.toString(),
                      img: photo,
                      height: 250 + (i % 4) * 100 + (i % 2) * 50
                    }))}
                    ease="power3.out"
                    duration={0.6}
                    stagger={0.05}
                    animateFrom="bottom"
                    scaleOnHover
                    hoverScale={0.95}
                    blurToFocus
                    colorShiftOnHover={false}
                  />
                </div>
              )}

              {galleryView === 'chroma' && (
                <div className="w-full mt-6 bg-ink rounded-[28px] p-5 md:p-8 border-2 border-ink overflow-hidden shadow-hard">
                  <ChromaGrid
                    items={photos.map((photo, i) => ({
                      image: photo,
                      title: event.shortTitle,
                      subtitle: `Photo ${i + 1} of ${photos.length}`,
                      accent: categoryBadgeColors[event.category]?.includes('lime')
                        ? '#CFFF5E'
                        : categoryBadgeColors[event.category]?.includes('pink')
                        ? '#FE98F4'
                        : categoryBadgeColors[event.category]?.includes('[#ABDAFC]')
                        ? '#ABDAFC'
                        : '#AEADFF',
                    }))}
                    reveal="spotlight"
                    columns={3}
                    minCardWidth={200}
                    gap={14}
                    radius={300}
                    aspectRatio="3 / 2"
                    cardRadius={18}
                    showInfo
                    frame={false}
                    softness={0.55}
                    damping={0.4}
                    fadeOut={0.55}
                    grayscale={0.85}
                    dim={0.1}
                    glow={0.65}
                    borderGlow={1.2}
                  />
                </div>
              )}


              {galleryView === 'grid' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
                  {photos.map((photo, i) => (
                    <EventImageEffect
                      key={i}
                      type={getEffectTypeForEvent(event.id)}
                      imageSrc={photo}
                      alt={`${event.title} - Photo #${i + 1}`}
                      aspectRatio="4/3"
                      badgeLabel={`#0${i + 1}`}
                      onClick={() => setLightboxIndex(i)}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 pointer-events-none">
                        <span className="pixel text-[9px] text-cream">
                          PHOTO #${i + 1}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/30 bg-white/20 text-cream backdrop-blur-md">
                          <Maximize2 size={14} />
                        </span>
                      </div>
                    </EventImageEffect>
                  ))}
                </div>
              )}
            </section>
        )}

        {/* ───────────────────────────────────────────────────────────────────────
            4. Full Story & Highlights Grid
        ─────────────────────────────────────────────────────────────────────── */}
        <section className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Full Narrative (7 cols) */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-[28px] border-2 border-ink bg-white p-6 md:p-8 shadow-hard space-y-5">
              <div className="flex items-center gap-2 border-b-2 border-ink/10 pb-4">
                <BookOpen size={18} className="text-peri" />
                <h3 className="font-display text-xl font-black uppercase text-ink">
                  The Full Story
                </h3>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-ink/80 md:text-base">
                {event.fullStory.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {event.outcome && (
                <div className="rounded-2xl border-2 border-ink bg-lime/20 p-5 mt-6 border-dashed">
                  <div className="flex items-center gap-2 text-ink font-display font-black text-sm uppercase">
                    <Award size={16} className="text-ink" />
                    <span>Event Outcome &amp; Impact</span>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-ink leading-relaxed font-medium">
                    {event.outcome}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Highlights & Resources (5 cols) */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[28px] border-2 border-ink bg-creamDeep p-6 md:p-8 shadow-hard space-y-5">
              <div className="flex items-center gap-2 border-b-2 border-ink/10 pb-4">
                <Sparkles size={18} className="text-pink" />
                <h3 className="font-display text-lg font-black uppercase text-ink">
                  Key Highlights
                </h3>
              </div>
              <ul className="space-y-3">
                {event.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-ink leading-snug">
                    <CheckCircle2 size={16} className="text-peri shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {event.resources && (
              <div className="rounded-[24px] border-2 border-ink bg-ink text-cream p-6 shadow-hard space-y-3">
                <span className="pixel text-[9px] text-lime">OFFICIAL TAKEAWAY</span>
                <h4 className="font-display text-base font-black text-cream">
                  {event.resources}
                </h4>
                <p className="text-xs text-[#AEADFF]">
                  Material and official documentation distributed to event attendees during the session.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────────
            5. Previous / Next Event Navigator
        ─────────────────────────────────────────────────────────────────────── */}
        <nav aria-label="Event navigation" className="border-t-2 border-ink pt-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {prevEvent ? (
              <button
                onClick={() => openEvent(prevEvent.slug)}
                className="group flex flex-col items-start rounded-2xl border-2 border-ink bg-cream p-5 text-left shadow-hard hover:bg-creamDeep hover:-translate-y-1 transition-all"
              >
                <span className="flex items-center gap-1 pixel text-[8px] text-inkSoft uppercase">
                  <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                  PREVIOUS EVENT
                </span>
                <span className="mt-1 font-display text-base font-black uppercase text-ink">
                  {prevEvent.shortTitle}
                </span>
                <span className="text-xs text-inkSoft line-clamp-1">{prevEvent.tagline}</span>
              </button>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-ink/20 p-5 flex items-center justify-center text-xs text-inkSoft font-mono">
                First Event of the Academic Year
              </div>
            )}

            {nextEvent ? (
              <button
                onClick={() => openEvent(nextEvent.slug)}
                className="group flex flex-col items-end rounded-2xl border-2 border-ink bg-cream p-5 text-right shadow-hard hover:bg-lime/20 hover:-translate-y-1 transition-all"
              >
                <span className="flex items-center gap-1 pixel text-[8px] text-inkSoft uppercase">
                  NEXT EVENT
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="mt-1 font-display text-base font-black uppercase text-ink">
                  {nextEvent.shortTitle}
                </span>
                <span className="text-xs text-inkSoft line-clamp-1">{nextEvent.tagline}</span>
              </button>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-ink/20 p-5 flex items-center justify-center text-xs text-inkSoft font-mono">
                Latest SDC CIT Event
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* ───────────────────────────────────────────────────────────────────────
          Full Screen Lightbox Modal
      ─────────────────────────────────────────────────────────────────────── */}
      <ImageLightbox
        photos={photos}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
        title={event.title}
      />
    </div>
  )
}
export default EventDetailPage
