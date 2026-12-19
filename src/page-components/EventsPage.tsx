"use client";
import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Calendar, Sparkles } from 'lucide-react';
import clsx from 'clsx';
import { DriftWall, type DriftWallItem } from '../components/ui/DriftWall';
import { EventAccordionShowcase } from '../components/events/EventAccordionShowcase';
import { UpcomingEvents } from '../sections/SpecialEvents';
import { useNavigation } from '../context/NavigationContext';
import { ORDERED_EVENTS } from '../data/eventsData';
import { EVENT_PHOTOS } from '../data/eventPhotos';
import { EventDetailPage } from './EventDetailPage';

const DOT_COLORS = [
  '#583DF6',
  '#7020B0',
  '#18A0E0',
  '#D808C8',
  '#583DF6',
  '#18A0E0',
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

export function EventsPage() {
  const { activeEventSlug, openEvent } = useNavigation();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const driftItems: DriftWallItem[] = useMemo(
    () =>
      DRIFT_ITEMS_DATA.map((p) => ({
        image: p.image,
        title: p.title,
        onClick: () => openEvent(p.slug),
      })),
    [openEvent]
  );

  if (activeEventSlug) {
    return <EventDetailPage slug={activeEventSlug} />;
  }

  const leftWall = ORDERED_EVENTS.filter((_, i) => i % 2 === 0);
  const rightWall = ORDERED_EVENTS.filter((_, i) => i % 2 === 1);

  return (
    <div className="bg-canvas text-ink">
      {/* 1. Kringle Work Header */}
      <section className="bg-canvas pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
                ( SDC CIT · 2025–2026 Archive )
              </span>
              <h1 className="kringle-h1 mt-4 text-ink">
                Events{' '}
                <span className="font-normal text-ink/35">
                  (0{ORDERED_EVENTS.length})
                </span>
              </h1>
            </div>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('up-close-events');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-hard-soft transition-transform hover:-translate-y-0.5"
            >
              <span>Browse Up Close</span>
              <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Kringle ProjectRow Hover-Peek Index List */}
      <section className="bg-canvas pb-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="border-t border-ink/15">
            {ORDERED_EVENTS.map((ev, idx) => {
              const isHovered = hoveredIdx === idx;
              const peekPhoto = encodeURI(EVENT_PHOTOS[ev.id]?.[0] ?? '/images/logo.png');
              const dotColor = DOT_COLORS[idx % DOT_COLORS.length];

              return (
                <div
                  key={ev.id}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => openEvent(ev.slug)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openEvent(ev.slug);
                    }
                  }}
                  className="group relative grid cursor-pointer items-center gap-4 border-b border-ink/15 py-6 sm:py-7 md:grid-cols-[80px_1.6fr_0.9fr_0.9fr_auto]"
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

                  <span className="font-mono text-xs text-inkSoft">
                    {ev.dateLabel}
                  </span>

                  <span className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </span>

                  {/* Floating Desktop Peek Thumbnail */}
                  <div
                    aria-hidden="true"
                    className={clsx(
                      'pointer-events-none hidden lg:block fixed right-20 top-1/2 -translate-y-1/2 z-40 h-[250px] w-[200px] overflow-hidden rounded-[20px] border-4 border-white shadow-kringle-lg transition-all duration-500 ease-kringle',
                      isHovered
                        ? 'opacity-100 scale-100 rotate-[-4deg]'
                        : 'opacity-0 scale-90 rotate-[4deg]'
                    )}
                  >
                    <img
                      src={peekPhoto}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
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
            6 Event Archives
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
          <div className="pb-12">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
              ( Case Studies &amp; Interactive Simulators )
            </span>
            <h2 className="kringle-h2 mt-2 text-ink">Up close.</h2>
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
            <div className="space-y-12 md:pt-[140px]">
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
  const cover = encodeURI(EVENT_PHOTOS[event.id]?.[0] ?? '/images/logo.png');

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
          className="h-full w-full object-cover transition-transform duration-700 ease-kringle group-hover:scale-[1.05]"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-ink backdrop-blur-md">
          <span>0{event.order}</span>
          <span className="opacity-40">·</span>
          <span className="inline-flex items-center gap-1">
            <Calendar size={12} />
            {event.dateLabel}
          </span>
        </div>

        <div className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow-card transition-all duration-300 group-hover:bg-ink group-hover:text-white">
          <span>See the event</span>
          <ArrowUpRight size={14} />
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
