"use client";
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useNavigation } from '../context/NavigationContext';
import { ORDERED_EVENTS } from '../data/eventsData';
import { EVENT_PHOTOS } from '../data/eventPhotos';

interface CardTheme {
  bg: string;
  ink: string;
  muted: string;
  pillBg: string;
  pillInk: string;
  btnBg: string;
  btnInk: string;
}

const CARD_THEMES: CardTheme[] = [
  {
    bg: '#EFEAF8',
    ink: '#110E1B',
    muted: 'rgba(17,14,27,0.72)',
    pillBg: 'rgba(88,61,246,0.1)',
    pillInk: '#583DF6',
    btnBg: '#583DF6',
    btnInk: '#FFFFFF',
  },
  {
    bg: '#161326',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.78)',
    pillBg: 'rgba(216,8,200,0.2)',
    pillInk: '#FAD2F6',
    btnBg: '#D808C8',
    btnInk: '#FFFFFF',
  },
  {
    bg: '#E8F4FA',
    ink: '#110E1B',
    muted: 'rgba(17,14,27,0.74)',
    pillBg: 'rgba(24,160,224,0.12)',
    pillInk: '#0B6E9E',
    btnBg: '#18A0E0',
    btnInk: '#FFFFFF',
  },
  {
    bg: '#F7EBF6',
    ink: '#110E1B',
    muted: 'rgba(17,14,27,0.74)',
    pillBg: 'rgba(216,8,200,0.1)',
    pillInk: '#9E0592',
    btnBg: '#D808C8',
    btnInk: '#FFFFFF',
  },
  {
    bg: '#EAE8F2',
    ink: '#110E1B',
    muted: 'rgba(17,14,27,0.74)',
    pillBg: 'rgba(112,32,176,0.1)',
    pillInk: '#7020B0',
    btnBg: '#7020B0',
    btnInk: '#FFFFFF',
  },
  {
    bg: '#121926',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.8)',
    pillBg: 'rgba(24,160,224,0.2)',
    pillInk: '#B4ECFF',
    btnBg: '#18A0E0',
    btnInk: '#FFFFFF',
  },
];

export function Events() {
  const { navigate, openEvent } = useNavigation();

  return (
    <section id="events" className="scroll-mt-28 bg-canvas py-[90px] lg:py-[130px]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
              ( 02 · Selected Events // 01 to 06 )
            </span>
            <h2 className="kringle-h2 mt-2 text-ink">
              Official Events &amp; Workshops
            </h2>
          </div>

          <Button variant="ghost" size="md" onClick={() => navigate('events')}>
            <span>Explore All 06</span>
            <ArrowRight size={15} className="ml-2" />
          </Button>
        </div>

        {/* Kringle Sticky Card Stack */}
        <div className="relative space-y-6 pb-6 lg:space-y-8">
          {ORDERED_EVENTS.map((event, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const photos = EVENT_PHOTOS[event.id] ?? [];
            const mainPhoto = encodeURI(photos[0] ?? '/images/logo.png');
            const thumbPhoto = encodeURI(photos[1] ?? photos[0] ?? '/images/logo.png');
            const tiltClass =
              idx % 2 === 0 ? 'lg:rotate-[0.8deg]' : 'lg:rotate-[-1.1deg]';

            return (
              <article
                key={event.id}
                onClick={() => openEvent(event.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openEvent(event.slug);
                  }
                }}
                style={{
                  backgroundColor: theme.bg,
                  color: theme.ink,
                  top: `${88 + idx * 12}px`,
                }}
                className={`group lg:sticky grid cursor-pointer gap-5 rounded-[28px] sm:rounded-[32px] p-3.5 sm:p-4 shadow-kringle-lg transition-transform duration-500 ease-kringle hover:rotate-0 lg:h-[70vh] lg:min-h-[490px] lg:max-h-[590px] lg:grid-cols-[1.28fr_410px] ${tiltClass}`}
              >
                {/* Left Bleed Photo */}
                <div className="relative h-[250px] sm:h-[320px] lg:h-full overflow-hidden rounded-[20px] sm:rounded-[24px] bg-ink/10">
                  <img
                    src={mainPhoto}
                    alt={event.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-kringle group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-ink backdrop-blur-md">
                    <span>0{event.order}</span>
                    <span className="opacity-40">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} />
                      {event.dateLabel}
                    </span>
                  </div>

                  {event.stats[0] && (
                    <div className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                      <span className="font-bold text-logoSky">{event.stats[0].value}</span>{' '}
                      {event.stats[0].label}
                    </div>
                  )}
                </div>

                {/* Right Info Column */}
                <div className="flex flex-col justify-between p-3 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className="inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider"
                        style={{
                          backgroundColor: theme.pillBg,
                          color: theme.pillInk,
                        }}
                      >
                        {event.category}
                      </span>
                      <p
                        className="mt-2 font-mono text-[11px] uppercase tracking-wider"
                        style={{ color: theme.muted }}
                      >
                        {event.badge}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="hidden sm:block h-[84px] w-[68px] shrink-0 rotate-[-5deg] overflow-hidden rounded-[12px] border-[3px] border-white shadow-card transition-transform duration-500 ease-kringle group-hover:rotate-0">
                        <img
                          src={thumbPhoto}
                          alt={`${event.shortTitle} highlight`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>

                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-kringle group-hover:rotate-45"
                        style={{
                          backgroundColor: theme.btnBg,
                          color: theme.btnInk,
                        }}
                        aria-hidden="true"
                      >
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </div>

                  <div className="my-5">
                    <h3 className="kringle-h3 leading-tight">{event.title}</h3>
                    <p
                      className="mt-3 text-sm sm:text-base leading-relaxed line-clamp-3"
                      style={{ color: theme.muted }}
                    >
                      {event.tagline}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div
                      className="rounded-2xl px-4 py-3 text-xs sm:text-sm"
                      style={{
                        backgroundColor: theme.pillBg,
                        color: theme.ink,
                      }}
                    >
                      <span className="opacity-70">Speakers / Lead:</span>{' '}
                      <strong className="font-semibold">{event.speakersOrLead}</strong>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-medium">
                      <div className="flex flex-wrap gap-2">
                        {event.stats.slice(1, 3).map((st) => (
                          <span
                            key={st.label}
                            className="rounded-full px-3 py-1"
                            style={{
                              backgroundColor: theme.pillBg,
                              color: theme.pillInk,
                            }}
                          >
                            <strong>{st.value}</strong> {st.label}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 font-semibold group-hover:underline">
                        Open Case Study &amp; Sim <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
