"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  Camera,
  Cpu,
  Sparkles,
} from 'lucide-react';
import clsx from 'clsx';
import { DriftWall, type DriftWallItem } from '../components/ui/DriftWall';
import { EventAccordionShowcase } from '../components/events/EventAccordionShowcase';
import { UpcomingEvents } from '../sections/SpecialEvents';
import { useNavigation } from '../context/NavigationContext';
import { ORDERED_EVENTS, type EventDetail } from '../data/eventsData';
import { EVENT_PHOTOS } from '../data/eventPhotos';
import { EventDetailPage } from './EventDetailPage';

gsap.registerPlugin(ScrollTrigger);

const DOT_COLORS = [
  '#583DF6',
  '#7020B0',
  '#18A0E0',
  '#D808C8',
  '#583DF6',
  '#18A0E0',
];

const CATEGORIES: Array<'All' | EventDetail['category']> = [
  'All',
  'Ceremony',
  'Competition',
  'Workshop',
  'Seminar',
];

const DRIFT_ITEMS_DATA: Array<{ image: string; slug: string; title: string }> =
  ORDERED_EVENTS.flatMap((ev) => {
    const photos = EVENT_PHOTOS[ev.id] ?? [];
    return photos.slice(0, 4).map((photo, idx) => ({
      image: encodeURI(photo),
      slug: ev.slug,
      title: `${ev.shortTitle} · #${idx + 1}`,
    }));
  });

const TOTAL_ARCHIVE_PHOTOS = ORDERED_EVENTS.reduce(
  (sum, ev) => sum + (EVENT_PHOTOS[ev.id]?.length ?? 0),
  0
);

export function EventsPage() {
  const { activeEventSlug, openEvent } = useNavigation();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | EventDetail['category']
  >('All');

  const pageRef = useRef<HTMLDivElement | null>(null);
  const peekRef = useRef<HTMLDivElement | null>(null);
  const cursorTarget = useRef({ x: 0, y: 0 });
  const cursorCurrent = useRef({ x: 0, y: 0 });

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return ORDERED_EVENTS;
    return ORDERED_EVENTS.filter((ev) => ev.category === selectedCategory);
  }, [selectedCategory]);

  const driftItems: DriftWallItem[] = useMemo(
    () =>
      DRIFT_ITEMS_DATA.map((p) => ({
        image: p.image,
        title: p.title,
        onClick: () => openEvent(p.slug),
      })),
    [openEvent]
  );

  // Smooth spring-lerp cursor follower for the desktop hover-peek thumbnail
  useEffect(() => {
    if (activeEventSlug) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const tick = () => {
      const target = cursorTarget.current;
      const curr = cursorCurrent.current;
      const dx = target.x - curr.x;
      const dy = target.y - curr.y;

      curr.x += dx * 0.14;
      curr.y += dy * 0.14;

      if (peekRef.current) {
        const tilt = Math.max(-9, Math.min(9, dx * 0.12));
        peekRef.current.style.transform = `translate3d(${curr.x}px, ${curr.y}px, 0) rotate(${tilt - 3}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeEventSlug]);

  // GSAP entrance & scroll choreography
  useEffect(() => {
    if (activeEventSlug) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.events-hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.events-index-row', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.events-index-list',
          start: 'top 85%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, [activeEventSlug]);

  if (activeEventSlug) {
    return <EventDetailPage slug={activeEventSlug} />;
  }

  const leftWall = filteredEvents.filter((_, i) => i % 2 === 0);
  const rightWall = filteredEvents.filter((_, i) => i % 2 === 1);
  const activeHoverEvent =
    hoveredIdx !== null ? filteredEvents[hoveredIdx] ?? null : null;
  const activeHoverPhoto = activeHoverEvent
    ? encodeURI(EVENT_PHOTOS[activeHoverEvent.id]?.[0] ?? '/images/logo.png')
    : null;

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    cursorTarget.current = {
      x: e.clientX + 28,
      y: e.clientY - 125,
    };
  };

  return (
    <div ref={pageRef} className="bg-canvas text-ink">
      {/* 1. Editorial Hero & Telemetry Strip */}
      <section className="bg-canvas pt-28 pb-10 lg:pt-36 lg:pb-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="events-hero-stagger inline-block font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
                ( SDC CIT · 2026–27 Archive )
              </span>
              <h1 className="events-hero-stagger kringle-h1 mt-4 text-ink">
                Events{' '}
                <span className="font-normal text-ink/35">
                  (0{ORDERED_EVENTS.length})
                </span>
              </h1>
              <p className="events-hero-stagger kringle-lead mt-4 max-w-2xl text-inkSoft">
                Case studies, live interactive sandboxes, and captured moments from every sprint, workshop, and ceremony shipped by SDC CIT.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('up-close-events');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="events-hero-stagger inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-hard-soft transition-transform hover:-translate-y-0.5"
            >
              <span>Browse Up Close</span>
              <ArrowDown size={15} />
            </button>
          </div>

          {/* Season Telemetry Bar */}
          <div className="events-hero-stagger mt-10 grid grid-cols-2 divide-x divide-y divide-dashed divide-ink/15 rounded-[24px] border-2 border-dashed border-ink/15 bg-white/60 sm:grid-cols-4 sm:divide-y-0">
            <div className="p-4 sm:p-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-inkSoft">
                Shipped Events
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-ink">
                0{ORDERED_EVENTS.length}
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-inkSoft">
                Archive Frames
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-logoIndigo">
                {TOTAL_ARCHIVE_PHOTOS}
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-inkSoft">
                Live Simulators
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-logoMagenta">
                0{ORDERED_EVENTS.length}
              </p>
            </div>
            <div className="p-4 sm:p-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-inkSoft">
                Academic Term
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-ink">
                2026–27
              </p>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="events-hero-stagger mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter events by category"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? ORDERED_EVENTS.length
                    : ORDERED_EVENTS.filter((e) => e.category === cat).length;
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setHoveredIdx(null);
                    }}
                    className={clsx(
                      'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ease-kringle',
                      active
                        ? 'bg-ink text-white shadow-card'
                        : 'border border-ink/12 bg-white text-inkSoft hover:border-ink/30 hover:text-ink'
                    )}
                  >
                    <span>{cat}</span>
                    <span
                      className={clsx(
                        'font-mono text-[10px]',
                        active ? 'text-logoSky' : 'text-inkSoft/70'
                      )}
                    >
                      0{count}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-[11px] uppercase tracking-wider text-inkSoft">
              Showing 0{filteredEvents.length} of 0{ORDERED_EVENTS.length}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Cursor-Tracking Hover-Peek Index List */}
      <section
        className="bg-canvas pb-20"
        onPointerMove={handleListPointerMove}
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="events-index-list border-t border-ink/15">
            {filteredEvents.map((ev, idx) => {
              const isHovered = hoveredIdx === idx;
              const dotColor = DOT_COLORS[(ev.order - 1) % DOT_COLORS.length];
              const photoCount = EVENT_PHOTOS[ev.id]?.length ?? 0;

              return (
                <div
                  key={ev.id}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={(e) => {
                    cursorTarget.current = {
                      x: e.clientX + 28,
                      y: e.clientY - 125,
                    };
                    setHoveredIdx(idx);
                  }}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => openEvent(ev.slug)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openEvent(ev.slug);
                    }
                  }}
                  className="events-index-row group relative grid cursor-pointer items-center gap-4 border-b border-ink/15 py-6 sm:py-7 md:grid-cols-[80px_1.6fr_0.8fr_0.9fr_auto]"
                >
                  <span className="font-mono text-xs text-inkSoft">
                    0{ev.order}
                  </span>

                  <div className="flex items-center gap-3">
                    <span
                      className="inline-block shrink-0 rounded-full transition-all duration-300 ease-kringle"
                      style={{
                        width: isHovered ? 18 : 0,
                        height: 18,
                        backgroundColor: dotColor,
                        opacity: isHovered ? 1 : 0,
                      }}
                    />
                    <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink transition-colors group-hover:text-logoIndigo">
                      {ev.shortTitle}
                    </span>
                  </div>

                  <span className="font-mono text-xs uppercase tracking-wider text-inkSoft">
                    {ev.category}
                  </span>

                  <div className="flex items-center gap-3 font-mono text-xs text-inkSoft">
                    <span>{ev.dateLabel}</span>
                    {photoCount > 0 && (
                      <span className="hidden lg:inline-flex items-center gap-1 rounded-full bg-canvasAlt px-2.5 py-0.5 text-[10px] font-semibold text-ink">
                        <Camera size={10} />
                        {photoCount}
                      </span>
                    )}
                  </div>

                  <span className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Cursor-Tracking Peek Thumbnail (Desktop) */}
        <div
          ref={peekRef}
          aria-hidden="true"
          style={{ left: 0, top: 0 }}
          className={clsx(
            'pointer-events-none fixed z-40 hidden lg:block h-[260px] w-[215px] overflow-hidden rounded-[22px] border-4 border-white bg-ink shadow-kringle-lg transition-opacity duration-300 ease-kringle',
            activeHoverPhoto ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          )}
        >
          {activeHoverPhoto && activeHoverEvent && (
            <>
              <img
                src={activeHoverPhoto}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 text-white">
                <span className="font-mono text-[9px] uppercase tracking-wider text-logoSky">
                  {activeHoverEvent.category} · 0{activeHoverEvent.order}
                </span>
                <p className="font-display text-xs font-semibold leading-tight line-clamp-1">
                  {activeHoverEvent.shortTitle.replace(/^\d+\.\s*/, '')}
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 3. Interactive 3D Drift Wall Archive */}
      <section className="relative overflow-hidden bg-[#161326] py-10 text-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 pb-6 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-logoCyanLight animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-logoSky">
              Live 3D Photo Wall · Hover to pause · Click any frame
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/60">
            <Sparkles size={13} className="text-logoLavender" />
            {ORDERED_EVENTS.length} Event Archives
          </span>
        </div>

        <div style={{ height: 540 }} className="relative">
          <DriftWall
            items={driftItems}
            columns={5}
            tileWidth={240}
            tileHeight={162}
            gap={20}
            tilt={12}
            turn={-10}
            perspective={1200}
            depth={120}
            speed={28}
            direction="up"
            variance={0.35}
            parallax={0.5}
            lift={75}
            fade={0.12}
            dim={0.96}
            overlayColor="transparent"
            radius={16}
            roll={0}
            pauseOnHover={true}
            grayscale={false}
          />
        </div>
      </section>

      {/* 4. Kringle "Up close." 2-Column Staggered Photo Wall */}
      <section
        id="up-close-events"
        className="scroll-mt-24 bg-canvas py-[90px] lg:py-[130px]"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
                ( Case Studies &amp; Interactive Simulators )
              </span>
              <h2 className="kringle-h2 mt-2 text-ink">Up close.</h2>
            </div>

            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="rounded-full border border-ink/15 bg-white px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                Reset Filter ({selectedCategory})
              </button>
            )}
          </div>

          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            {/* Left Stagger Column */}
            <div className="space-y-12">
              {leftWall.map((ev) => (
                <EventWallCard
                  key={ev.id}
                  event={ev}
                  onOpen={() => openEvent(ev.slug)}
                />
              ))}
            </div>

            {/* Right Stagger Column (+140px offset on desktop matching Kringle) */}
            <div
              className={clsx(
                'space-y-12',
                rightWall.length > 0 && 'md:pt-[140px]'
              )}
            >
              {rightWall.map((ev) => (
                <EventWallCard
                  key={ev.id}
                  event={ev}
                  onOpen={() => openEvent(ev.slug)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Expanding Accordion Showcase */}
      <section
        id="ordered-events"
        className="scroll-mt-24 bg-canvasAlt py-[80px] lg:py-[110px]"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <EventAccordionShowcase onOpenEvent={openEvent} />
        </div>
      </section>

      {/* 6. Upcoming Events */}
      <UpcomingEvents />
    </div>
  );
}

function EventWallCard({
  event,
  onOpen,
}: {
  event: (typeof ORDERED_EVENTS)[number];
  onOpen: () => void;
}) {
  const photos = EVENT_PHOTOS[event.id] ?? [];
  const cover = encodeURI(photos[0] ?? '/images/logo.png');
  const secondaryCover = photos[1] ? encodeURI(photos[1]) : null;

  return (
    <article
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group cursor-pointer space-y-5"
    >
      <div className="relative h-[380px] sm:h-[500px] overflow-hidden rounded-[26px] bg-ink/10 shadow-kringle">
        <img
          src={cover}
          alt={event.title}
          className={clsx(
            'h-full w-full object-cover transition-all duration-700 ease-kringle',
            secondaryCover
              ? 'group-hover:scale-[1.04] group-hover:opacity-0'
              : 'group-hover:scale-[1.05]'
          )}
          loading="lazy"
        />
        {secondaryCover && (
          <img
            src={secondaryCover}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-0 scale-[1.06] transition-all duration-700 ease-kringle group-hover:opacity-100 group-hover:scale-100"
            loading="lazy"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-ink backdrop-blur-md">
          <span>0{event.order}</span>
          <span className="opacity-40">·</span>
          <span className="inline-flex items-center gap-1">
            <Calendar size={12} />
            {event.dateLabel}
          </span>
        </div>

        <div className="absolute right-5 top-5 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-logoSky backdrop-blur-md">
          <Cpu size={11} />
          <span>Interactive Sim</span>
        </div>

        <div className="absolute bottom-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur-md">
          <Camera size={12} />
          <span>{photos.length} Photos</span>
        </div>

        <div className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow-card transition-all duration-300 group-hover:bg-ink group-hover:text-white">
          <span>See the event</span>
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 px-1">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-logoIndigo">
            {event.category}
          </span>
          <h3 className="kringle-h3 mt-1 text-ink group-hover:text-logoIndigo transition-colors">
            {event.title}
          </h3>
          <p className="mt-2 max-w-md text-sm text-inkSoft line-clamp-2">
            {event.tagline}
          </p>
        </div>

        {event.stats[0] && (
          <div className="hidden sm:block text-right shrink-0">
            <p className="font-display text-2xl font-bold text-ink">
              {event.stats[0].value}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-inkSoft">
              {event.stats[0].label}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

export default EventsPage;
