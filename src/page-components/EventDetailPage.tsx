"use client";
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Grid3x3,
  Layers,
  LayoutGrid,
  Maximize2,
  ScrollText,
  Share2,
  Sparkles,
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { ORDERED_EVENTS, type EventDetail } from '../data/eventsData';
import { EVENT_PHOTOS } from '../data/eventPhotos';
import {
  InaugurationEffect,
  SkillIssuesEffect,
  DsaDustedEffect,
  DsaChallengeEffect,
  PitchEffect,
  GitDeploymentEffect,
} from '../components/events/EventAnimations';
import { ImageLightbox } from '../components/ui/ImageLightbox';
import { EventImageEffect, type EventEffectType } from '../components/events/EventImageEffect';
import ChromaGrid from '../components/ui/ChromaGrid';
import Masonry from '../components/ui/Masonry';

function getEffectTypeForEvent(eventId: string): EventEffectType {
  switch (eventId) {
    case 'event-1':
      return 'inauguration';
    case 'event-2':
      return 'skill-issues';
    case 'event-3':
      return 'dsa-dusted';
    case 'event-4':
      return 'dsa-challenge';
    case 'event-5':
      return 'how-to-pitch';
    case 'event-6':
      return 'git-deploy';
    default:
      return 'inauguration';
  }
}

const POSTER_THEMES: Array<{
  bg: string;
  ink: string;
  muted: string;
  pillBg: string;
  pillInk: string;
  borderDashed: string;
  ticketBg: string;
}> = [
  {
    bg: '#EFEAF8',
    ink: '#110E1B',
    muted: 'rgba(17,14,27,0.72)',
    pillBg: 'rgba(88,61,246,0.12)',
    pillInk: '#583DF6',
    borderDashed: 'rgba(17,14,27,0.2)',
    ticketBg: 'rgba(255,255,255,0.6)',
  },
  {
    bg: '#161326',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.78)',
    pillBg: 'rgba(216,8,200,0.2)',
    pillInk: '#FAD2F6',
    borderDashed: 'rgba(255,255,255,0.22)',
    ticketBg: 'rgba(255,255,255,0.05)',
  },
  {
    bg: '#E8F4FA',
    ink: '#110E1B',
    muted: 'rgba(17,14,27,0.72)',
    pillBg: 'rgba(24,160,224,0.14)',
    pillInk: '#0B6E9E',
    borderDashed: 'rgba(17,14,27,0.2)',
    ticketBg: 'rgba(255,255,255,0.65)',
  },
  {
    bg: '#F7EBF6',
    ink: '#110E1B',
    muted: 'rgba(17,14,27,0.74)',
    pillBg: 'rgba(216,8,200,0.12)',
    pillInk: '#9E0592',
    borderDashed: 'rgba(17,14,27,0.2)',
    ticketBg: 'rgba(255,255,255,0.6)',
  },
  {
    bg: '#EAE8F2',
    ink: '#110E1B',
    muted: 'rgba(17,14,27,0.72)',
    pillBg: 'rgba(112,32,176,0.12)',
    pillInk: '#7020B0',
    borderDashed: 'rgba(17,14,27,0.2)',
    ticketBg: 'rgba(255,255,255,0.6)',
  },
  {
    bg: '#121926',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.8)',
    pillBg: 'rgba(24,160,224,0.2)',
    pillInk: '#B4ECFF',
    borderDashed: 'rgba(255,255,255,0.22)',
    ticketBg: 'rgba(255,255,255,0.05)',
  },
];

interface EventDetailPageProps {
  slug: string;
}

export function EventDetailPage({ slug }: EventDetailPageProps) {
  const { openEvent, closeEvent } = useNavigation();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [galleryView, setGalleryView] = useState<'filmstrip' | 'chroma' | 'masonry' | 'grid'>('filmstrip');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const filmRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const scrollFilmstrip = (dir: -1 | 1) => {
    const el = filmRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };
  const dragScroll = useRef<{ active: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const eventIndex = ORDERED_EVENTS.findIndex(
    (e) => (slug && e.slug.toLowerCase() === slug.toLowerCase()) || e.id === slug
  );
  const resolvedIndex = eventIndex !== -1 ? eventIndex : 0;
  const event: EventDetail = ORDERED_EVENTS[resolvedIndex];
  const prevEvent = resolvedIndex > 0 ? ORDERED_EVENTS[resolvedIndex - 1] : null;
  const nextEvent =
    resolvedIndex < ORDERED_EVENTS.length - 1 ? ORDERED_EVENTS[resolvedIndex + 1] : null;

  const photos = (EVENT_PHOTOS[event.id] ?? []).map((p) => encodeURI(p));
  const theme = POSTER_THEMES[resolvedIndex % POSTER_THEMES.length];

  const renderInteractiveComponent = () => {
    switch (event.id) {
      case 'event-1':
        return <InaugurationEffect />;
      case 'event-2':
        return <SkillIssuesEffect />;
      case 'event-3':
        return <DsaDustedEffect />;
      case 'event-4':
        return <DsaChallengeEffect />;
      case 'event-5':
        return <PitchEffect />;
      case 'event-6':
        return <GitDeploymentEffect />;
      default:
        return null;
    }
  };

  const onFilmDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = filmRef.current;
    if (!el) return;
    dragScroll.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onFilmMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = filmRef.current;
    const st = dragScroll.current;
    if (!el || !st.active) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 6) st.moved = true;
    el.scrollLeft = st.scrollLeft - dx;
  };

  const onFilmUp = () => {
    dragScroll.current.active = false;
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-logoIndigo via-logoMagenta to-logoCyan transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* 1. Full-Bleed Kringle Case Poster + 4-Cell Dashed Ticket */}
      <section
        style={{ backgroundColor: theme.bg, color: theme.ink }}
        className="pt-28 pb-16 lg:pt-36 lg:pb-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          {/* Top Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-10">
            <button
              type="button"
              onClick={closeEvent}
              style={{ backgroundColor: theme.pillBg, color: theme.ink }}
              className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold backdrop-blur-md transition-transform hover:-translate-x-0.5"
            >
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
              <span>All 06 Events</span>
            </button>

            {/* Quick Section Jump Pills (Desktop) */}
            <div className="hidden md:flex items-center gap-1.5 rounded-full px-2 py-1 backdrop-blur-md" style={{ backgroundColor: theme.pillBg }}>
              {[
                { id: 'event-story', label: 'Story' },
                { id: 'event-simulator', label: 'Simulator' },
                ...(photos.length > 0 ? [{ id: 'event-gallery', label: 'Gallery' }] : []),
                { id: 'event-stats', label: 'Stats' },
              ].map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => jumpToSection(sec.id)}
                  style={{ color: theme.ink }}
                  className="rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-opacity hover:opacity-70"
                >
                  {sec.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyLink}
                style={{ backgroundColor: theme.pillBg, color: theme.ink }}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-transform active:scale-95"
              >
                {copiedLink ? <Check size={13} /> : <Share2 size={13} />}
                <span>{copiedLink ? 'Copied!' : 'Share'}</span>
              </button>
              <span
                style={{ backgroundColor: theme.pillBg, color: theme.ink }}
                className="rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider"
              >
                Case 0{event.order} / 0{ORDERED_EVENTS.length}
              </span>
            </div>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.85fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  style={{ backgroundColor: theme.pillBg, color: theme.pillInk }}
                  className="rounded-full px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider"
                >
                  {event.category}
                </span>
                <span
                  style={{ color: theme.muted }}
                  className="font-mono text-xs uppercase tracking-wider"
                >
                  {event.badge}
                </span>
              </div>

              <h1 className="kringle-h1 mt-5" style={{ color: theme.ink }}>
                {event.title}
              </h1>

              <p
                className="kringle-lead mt-5 max-w-2xl"
                style={{ color: theme.muted }}
              >
                {event.tagline}
              </p>

              {/* 4-Cell Dashed Kringle Case Ticket */}
              <div
                style={{
                  borderColor: theme.borderDashed,
                  backgroundColor: theme.ticketBg,
                }}
                className="mt-10 grid grid-cols-2 divide-x divide-y divide-dashed rounded-[24px] border-2 border-dashed sm:grid-cols-4 sm:divide-y-0 backdrop-blur-sm"
              >
                <div className="p-4 sm:p-5" style={{ borderColor: theme.borderDashed }}>
                  <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: theme.muted }}>
                    Date
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold">{event.dateLabel}</p>
                </div>

                <div className="p-4 sm:p-5" style={{ borderColor: theme.borderDashed }}>
                  <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: theme.muted }}>
                    Speakers / Lead
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold line-clamp-2">
                    {event.speakersOrLead}
                  </p>
                </div>

                <div className="p-4 sm:p-5" style={{ borderColor: theme.borderDashed }}>
                  <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: theme.muted }}>
                    Affiliation
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold line-clamp-2">
                    {event.affiliation}
                  </p>
                </div>

                <div className="p-4 sm:p-5" style={{ borderColor: theme.borderDashed }}>
                  <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: theme.muted }}>
                    {event.stats[0]?.label ?? 'Status'}
                  </span>
                  <p className="mt-1 font-display text-sm font-semibold">
                    {event.stats[0]?.value ?? 'Shipped'}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Cover Photo Poster with 8px white border & 4deg tilt */}
            {photos[0] && (
              <div className="flex justify-center lg:justify-end">
                <div
                  onClick={() => setLightboxIndex(0)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(0);
                    }
                  }}
                  className="group relative w-full max-w-[440px] cursor-pointer rotate-[3.5deg] overflow-hidden rounded-[24px] border-[8px] border-white bg-ink shadow-kringle-lg transition-transform duration-500 ease-kringle hover:rotate-0"
                >
                  <img
                    src={photos[0]}
                    alt={event.title}
                    className="h-[340px] sm:h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-ink backdrop-blur-md">
                    <Maximize2 size={12} /> Expand Photo
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Brief, Story & Outcome (Editorial Dot-Row Section) */}
      <section id="event-story" className="scroll-mt-24 bg-canvas py-[80px] lg:py-[110px]">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="space-y-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-logoMagenta" />
              <BookOpen size={18} className="text-logoIndigo" />
              <h2 className="kringle-h3 text-ink">The Brief &amp; Full Story</h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-inkSoft sm:text-lg">
              {event.fullStory.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {event.outcome && (
              <div className="rounded-[24px] border-2 border-dashed border-logoIndigo/35 bg-logoLavender/40 p-6 sm:p-8">
                <div className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                  <Award size={18} className="text-logoIndigo" />
                  <span>Event Outcome &amp; Impact</span>
                </div>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-ink/85">
                  {event.outcome}
                </p>
              </div>
            )}
          </div>

          {/* Right Highlights & Takeaway */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[28px] bg-canvasAlt p-7 sm:p-8">
              <div className="flex items-center gap-2.5 border-b border-ink/12 pb-4">
                <span className="h-3 w-3 rounded-full bg-logoCyan" />
                <h3 className="kringle-h4 text-ink">Key Highlights</h3>
              </div>

              <ul className="mt-5 space-y-3.5">
                {event.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-inkSoft"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-logoIndigo"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {event.resources && (
              <div className="rounded-[28px] bg-ink p-7 text-white shadow-kringle">
                <span className="font-mono text-[11px] uppercase tracking-wider text-logoSky">
                  Official Takeaway
                </span>
                <h4 className="mt-2 font-display text-lg font-semibold text-white">
                  {event.resources}
                </h4>
                <p className="mt-2 text-xs text-white/70">
                  Material and documentation shared with attendees during the session.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Live Event Interactive Simulator */}
      <section id="event-simulator" className="scroll-mt-24 bg-canvasAlt py-[70px] lg:py-[100px]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-logoMagenta animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                Live Event Simulator · Interactive Sandbox
              </span>
            </div>
            <span className="font-mono text-xs text-inkSoft">
              Try controls inside the module
            </span>
          </div>

          <div className="overflow-hidden rounded-[28px] bg-white p-2 sm:p-4 shadow-kringle">
            {renderInteractiveComponent()}
          </div>
        </div>
      </section>

      {/* 4. Film Strip & Gallery Modes (Filmstrip default + Chroma/Masonry/Grid) */}
      {photos.length > 0 && (
        <section id="event-gallery" className="scroll-mt-24 bg-canvas py-[80px] lg:py-[120px]">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6 pb-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
                  ( Event Archive · {photos.length} Photos )
                </span>
                <h2 className="kringle-h2 mt-2 text-ink">Captured Moments.</h2>
                <p className="mt-2 text-sm text-inkSoft">
                  Drag the horizontal film strip, or switch between Chroma, Masonry, and Grid modes.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-ink/12 bg-canvasAlt p-1.5">
                <button
                  type="button"
                  onClick={() => setGalleryView('filmstrip')}
                  className={clsx(
                    'flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
                    galleryView === 'filmstrip'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-inkSoft hover:text-ink'
                  )}
                >
                  <ScrollText size={13} />
                  <span>Filmstrip</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryView('chroma')}
                  className={clsx(
                    'flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
                    galleryView === 'chroma'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-inkSoft hover:text-ink'
                  )}
                >
                  <Grid3x3 size={13} />
                  <span>Chroma</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryView('masonry')}
                  className={clsx(
                    'flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
                    galleryView === 'masonry'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-inkSoft hover:text-ink'
                  )}
                >
                  <Layers size={13} />
                  <span>Masonry</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryView('grid')}
                  className={clsx(
                    'flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
                    galleryView === 'grid'
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-inkSoft hover:text-ink'
                  )}
                >
                  <LayoutGrid size={13} />
                  <span>Grid</span>
                </button>
              </div>
            </div>

            {galleryView === 'filmstrip' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-inkSoft">
                    Drag horizontally or use arrows · Click any frame to expand
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollFilmstrip(-1)}
                      aria-label="Scroll filmstrip left"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollFilmstrip(1)}
                      aria-label="Scroll filmstrip right"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
                <div
                  ref={filmRef}
                  onPointerDown={onFilmDown}
                  onPointerMove={onFilmMove}
                  onPointerUp={onFilmUp}
                  onPointerCancel={onFilmUp}
                  className="flex cursor-grab active:cursor-grabbing gap-5 overflow-x-auto pb-6 select-none"
                >
                {photos.map((photo, i) => (
                  <button
                    key={photo + i}
                    type="button"
                    onClick={() => {
                      if (!dragScroll.current.moved) setLightboxIndex(i);
                    }}
                    className="group relative h-[320px] sm:h-[400px] w-[260px] sm:w-[340px] shrink-0 overflow-hidden rounded-[24px] bg-ink/10 shadow-card transition-transform duration-500 ease-kringle hover:-translate-y-1.5"
                  >
                    <img
                      src={photo}
                      alt={`${event.shortTitle} moment ${i + 1}`}
                      className="h-full w-full object-cover pointer-events-none transition-transform duration-700 group-hover:scale-105"
                      draggable={false}
                      loading="lazy"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold text-ink backdrop-blur-md">
                      0{i + 1} / {photos.length}
                    </span>
                  </button>
                ))}
                </div>
              </div>
            )}

            {galleryView === 'masonry' && (
              <div
                className="relative w-full overflow-hidden rounded-[28px] bg-canvasAlt p-2"
                style={{ minHeight: '600px' }}
              >
                <Masonry
                  items={photos.map((photo, i) => ({
                    id: i.toString(),
                    img: photo,
                    height: 250 + (i % 4) * 100 + (i % 2) * 50,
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
              <div className="w-full overflow-hidden rounded-[28px] bg-ink p-5 md:p-8 shadow-kringle-lg">
                <ChromaGrid
                  items={photos.map((photo, i) => ({
                    image: photo,
                    title: event.shortTitle,
                    subtitle: `Photo ${i + 1} of ${photos.length}`,
                    accent: '#D808C8',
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
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="font-mono text-xs text-white">
                        PHOTO #{i + 1}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
                        <Maximize2 size={14} />
                      </span>
                    </div>
                  </EventImageEffect>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. 3-Column Dashed Stats Band & Next Event */}
      <section id="event-stats" className="scroll-mt-24 bg-ink py-[80px] text-white lg:py-[110px]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 space-y-14">
          <div>
            <div className="flex items-center gap-2 pb-6">
              <Sparkles size={15} className="text-logoMagentaLight" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-logoSky">
                By The Numbers
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {event.stats.map((st, idx) => (
                <div
                  key={`${st.label}-${idx}`}
                  className="rounded-[24px] border-2 border-dashed border-white/20 p-7"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-white/60">
                    {st.label}
                  </span>
                  <p className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white">
                    {st.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Prev / Next Project Footer Loop */}
          <nav
            aria-label="Event navigation"
            className="grid gap-5 border-t border-white/15 pt-10 sm:grid-cols-2"
          >
            {prevEvent ? (
              <button
                type="button"
                onClick={() => openEvent(prevEvent.slug)}
                className="group flex flex-col items-start rounded-[24px] border border-white/15 bg-white/[0.04] p-7 text-left transition-all hover:bg-white/[0.09]"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-logoSky">
                  <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                  Previous Event
                </span>
                <span className="mt-2 font-display text-2xl font-semibold text-white">
                  {prevEvent.shortTitle}
                </span>
                <span className="mt-1 text-sm text-white/65 line-clamp-1">
                  {prevEvent.tagline}
                </span>
              </button>
            ) : (
              <div className="flex items-center justify-center rounded-[24px] border border-dashed border-white/15 p-7 font-mono text-xs text-white/45">
                First Event of the Academic Year
              </div>
            )}

            {nextEvent ? (
              <button
                type="button"
                onClick={() => openEvent(nextEvent.slug)}
                className="group flex flex-col items-end rounded-[24px] border border-white/15 bg-white/[0.04] p-7 text-right transition-all hover:bg-logoIndigo"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white/80">
                  Next Event
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-2 font-display text-2xl font-semibold text-white">
                  {nextEvent.shortTitle}
                </span>
                <span className="mt-1 text-sm text-white/75 line-clamp-1">
                  {nextEvent.tagline}
                </span>
              </button>
            ) : (
              <div className="flex items-center justify-center rounded-[24px] border border-dashed border-white/15 p-7 font-mono text-xs text-white/45">
                Latest SDC CIT Event
              </div>
            )}
          </nav>
        </div>
      </section>

      <ImageLightbox
        photos={photos}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
        title={event.title}
      />
    </div>
  );
}

export default EventDetailPage;
