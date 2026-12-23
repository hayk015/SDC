"use client";
import { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import clsx from 'clsx';

interface UpcomingEventItem {
  num: string;
  day: string;
  month: string;
  meta: string;
  title: string;
  subtitle: string;
  lines: string[];
  venue: string;
  seats: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  raise?: boolean;
  featuredTag?: string;
}

const UPCOMING_ITEMS: UpcomingEventItem[] = [
  {
    num: '01',
    day: '25',
    month: 'OCT',
    meta: '2026 · KEYNOTE',
    title: 'Talk of Choice',
    subtitle: 'Careers in Tech & Industry Perspectives',
    lines: ['KEYNOTE: CAREERS IN TECH', 'INDUSTRY PERSPECTIVES', 'LIVE Q&A WITH ENGINEERS'],
    venue: 'Main Auditorium / CIT',
    seats: '120 Seats',
    accent: '#18A0E0',
    badgeBg: '#E8F4FA',
    badgeText: '#0B6E9E',
  },
  {
    num: '02',
    day: '10',
    month: 'NOV',
    meta: 'ENTRY FREE · SPRINT',
    title: 'Demo Night & Sprint',
    subtitle: 'Speed Coding & Live Product Pitches',
    lines: ['SDC SPEED CODING SHOWCASE', 'LIVE PRODUCT PITCHES', 'PEER FEEDBACK & DEMOS'],
    venue: 'Innovation Lab / SDC',
    seats: '60 Seats',
    accent: '#D808C8',
    badgeBg: '#F7EBF6',
    badgeText: '#9E0592',
    raise: true,
    featuredTag: 'Flagship',
  },
  {
    num: '03',
    day: '26',
    month: 'NOV',
    meta: '7 PM · CONTEST',
    title: 'Prize Quiz & Hackathon',
    subtitle: 'Teams of 2+ · Cash Prizes & Merch',
    lines: ['ALL AND EVERYTHING', 'TEAMS OF 2 OR MORE', 'CASH PRIZES & MERCH'],
    venue: 'CIT Main Block',
    seats: '80 Teams',
    accent: '#583DF6',
    badgeBg: '#EFEAF8',
    badgeText: '#583DF6',
  },
];

export function UpcomingEvents() {
  const { ref, isVisible } = useScrollReveal(0.12);
  const { navigate } = useNavigation();
  const [rsvpEvent, setRsvpEvent] = useState<string | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const openRsvp = (title: string) => {
    setRsvpEvent(title);
    setRsvpSubmitted(false);
  };

  const closeRsvp = () => {
    setRsvpEvent(null);
    setRsvpSubmitted(false);
    setRsvpName('');
    setRsvpEmail('');
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim() || !rsvpEmail.trim()) return;
    setRsvpSubmitted(true);
  };

  return (
    <section
      id="upcoming-events"
      className="relative overflow-hidden scroll-mt-24 bg-[#161326] py-[96px] text-white lg:py-[136px]"
    >
      {/* Architectural Dot Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(180, 236, 255, 0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 45%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 45%, black 40%, transparent 100%)',
        }}
      />

      {/* Ambient Logo-Palette Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[420px] w-[420px] rounded-full opacity-20 blur-[140px]"
        style={{ background: '#D808C8' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-[380px] w-[380px] rounded-full opacity-20 blur-[140px]"
        style={{ background: '#583DF6' }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-logoCyanLight animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-logoSky">
                SDC CIT // Next Sessions
              </span>
            </div>
            <h2 className="kringle-h2 mt-4 text-white">Upcoming Sprints</h2>
            <p className="kringle-lead mt-3 max-w-2xl text-white/70">
              Upcoming build sprints, hackathons, demo nights, and tech sessions planned for the term.
              Lock in a seat before capacity fills.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-xs uppercase tracking-wider text-logoSky backdrop-blur-md">
            <Calendar size={14} />
            <span>2026–27 Calendar</span>
          </div>
        </div>

        {/* Featured Next-Up Split Ticket Card */}
        <div className="group relative mt-10 overflow-hidden rounded-[30px] border border-white/15 bg-gradient-to-br from-white/[0.09] via-white/[0.05] to-logoIndigo/15 backdrop-blur-xl shadow-kringle-lg lg:grid lg:grid-cols-[1.45fr_0.75fr]">
          {/* Left Content */}
          <div className="p-6 sm:p-9 lg:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-logoMagenta px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                17 FEB · NEXT UP
              </span>
              <span className="rounded-full border border-white/20 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-logoSky">
                #beginner-friendly
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-white/65">
                <MapPin size={12} className="text-logoCyanLight" />
                Free Entry · SDC Maker Lab / CIT
              </span>
            </div>

            <h3 className="kringle-h2 mt-5 text-white">
              Hack Night Starters{' '}
              <span className="text-logoMagentaLight font-normal">/</span>
            </h3>

            <p className="kringle-lead mt-3 max-w-2xl text-white/75">
              Parties from 2 to 6 builders pairing up across guided system design, frontend sandboxing, and rapid mini-project hacks.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                { icon: Users, text: '2–6 Builders / Squad' },
                { icon: Clock, text: '6:00 PM – 9:30 PM' },
                { icon: Sparkles, text: 'Live Mentorship' },
              ].map((tag) => {
                const Icon = tag.icon;
                return (
                  <span
                    key={tag.text}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-black/25 px-3.5 py-1.5 font-mono text-[11px] text-white/85"
                  >
                    <Icon size={12} className="text-logoSky" />
                    {tag.text}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Right Ticket Stub (Dashed Perforation Divider) */}
          <div className="relative flex flex-col justify-between border-t border-dashed border-white/20 bg-black/20 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            {/* Ticket Cutout Notches on Desktop */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[#161326]"
            />
            <span
              aria-hidden="true"
              className="hidden lg:block absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-[#161326]"
            />

            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                  Session Pass
                </span>
                <span className="font-mono text-[11px] font-semibold text-logoCyanLight">
                  OPEN RSVP
                </span>
              </div>

              <div className="mt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-3xl font-bold text-white">
                    48
                  </span>
                  <span className="font-mono text-xs text-white/60">
                    / 60 seats remaining
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[25%] rounded-full bg-gradient-to-r from-logoMagenta to-logoCyanLight" />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => openRsvp('Hack Night Starters')}
                className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-card transition-all duration-300 ease-kringle hover:bg-logoMagenta hover:text-white active:scale-[0.98]"
              >
                <span>Join the Event</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </button>
              <span className="text-center font-mono text-[10px] text-white/50">
                Instant confirmation · Zero registration fee
              </span>
            </div>
          </div>
        </div>

        {/* 3-Column Ticket Elevation Grid */}
        <div
          ref={ref}
          className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16"
        >
          {UPCOMING_ITEMS.map((item, i) => (
            <TicketCard
              key={item.title}
              item={item}
              index={i}
              isVisible={isVisible}
              onReserve={() => openRsvp(item.title)}
            />
          ))}
        </div>
      </div>

      {/* Quick RSVP Modal */}
      {rsvpEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Reserve seat for ${rsvpEvent}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeRsvp();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md animate-fade-in"
        >
          <div className="relative w-full max-w-md rounded-[28px] bg-canvas p-7 text-ink shadow-kringle-lg">
            <button
              type="button"
              onClick={closeRsvp}
              aria-label="Close RSVP modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-inkSoft transition-colors hover:bg-ink hover:text-white"
            >
              <X size={16} />
            </button>

            <span className="font-mono text-[11px] uppercase tracking-wider text-logoIndigo">
              SDC CIT · Seat Reservation
            </span>
            <h3 className="kringle-h3 mt-2 text-ink">{rsvpEvent}</h3>

            {rsvpSubmitted ? (
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-logoIndigo/25 bg-logoLavender/40 p-5">
                  <div className="flex items-center gap-2 font-display text-base font-semibold text-ink">
                    <CheckCircle2 size={18} className="text-logoIndigo" />
                    <span>Spot Reserved!</span>
                  </div>
                  <p className="mt-1.5 text-sm text-inkSoft">
                    We&apos;ve logged <strong>{rsvpName}</strong> ({rsvpEmail}) for{' '}
                    <strong>{rsvpEvent}</strong>. Watch your inbox for venue updates.
                  </p>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      closeRsvp();
                      navigate('contact');
                    }}
                    className="rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink hover:bg-canvasAlt"
                  >
                    Full Registration Form
                  </button>
                  <button
                    type="button"
                    onClick={closeRsvp}
                    className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-white hover:bg-logoIndigo"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-inkSoft">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="e.g. Aarav K."
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-logoIndigo"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-inkSoft">
                    CIT Email / Contact
                  </label>
                  <input
                    type="email"
                    required
                    value={rsvpEmail}
                    onChange={(e) => setRsvpEmail(e.target.value)}
                    placeholder="you@cit.edu.in"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-logoIndigo"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      closeRsvp();
                      navigate('contact');
                    }}
                    className="text-xs font-medium text-inkSoft underline-offset-4 hover:text-ink hover:underline"
                  >
                    Or go to Contact page
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-logoMagenta"
                  >
                    <span>Confirm Seat</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function TicketCard({
  item,
  index,
  isVisible,
  onReserve,
}: {
  item: UpcomingEventItem;
  index: number;
  isVisible: boolean;
  onReserve: () => void;
}) {
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);

  return (
    <article
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      onMouseLeave={() => setSpot(null)}
      className={clsx(
        'group relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-canvas text-ink shadow-kringle-lg transition-all duration-500 ease-kringle hover:-translate-y-2 reveal',
        item.raise && 'md:-translate-y-4',
        isVisible && 'visible',
        `stagger-${index + 1}`
      )}
    >
      {/* Subtle Top Accent Bar */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full"
        style={{ backgroundColor: item.accent }}
      />

      {/* Interactive Cursor Spotlight */}
      {spot && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, ${item.accent}18, transparent 70%)`,
          }}
        />
      )}

      <div className="relative z-10 flex flex-1 flex-col justify-between p-7 sm:p-8">
        <div>
          {/* Date Stamp + Index */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                style={{
                  backgroundColor: item.badgeBg,
                  color: item.badgeText,
                }}
                className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl font-mono leading-none"
              >
                <span className="text-xl font-bold">{item.day}</span>
                <span className="mt-0.5 text-[10px] font-semibold tracking-wider">
                  {item.month}
                </span>
              </div>

              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-inkSoft">
                  {item.meta}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-ink">
                  <Users size={11} style={{ color: item.accent }} />
                  {item.seats}
                </span>
              </div>
            </div>

            {item.featuredTag ? (
              <span
                style={{ backgroundColor: item.accent }}
                className="rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white"
              >
                {item.featuredTag}
              </span>
            ) : (
              <span className="font-mono text-xs text-inkSoft/50">
                /{item.num}
              </span>
            )}
          </div>

          {/* Title & Subtitle */}
          <h3 className="kringle-h3 mt-6 text-ink">{item.title}</h3>
          <p className="mt-1.5 text-sm text-inkSoft">{item.subtitle}</p>

          {/* Details List */}
          <ul className="mt-5 space-y-2 border-t border-ink/10 pt-4">
            {item.lines.map((line) => (
              <li
                key={line}
                className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-ink/80"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-logoIndigo">
            <MapPin size={13} />
            <span>{item.venue}</span>
          </div>
        </div>

        {/* Dashed Ticket Tear Footer */}
        <div className="relative mt-7 border-t-2 border-dashed border-ink/12 pt-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-inkSoft">
              <Sparkles size={13} style={{ color: item.accent }} />
              SDC CIT Track
            </span>

            <button
              type="button"
              onClick={onReserve}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-all duration-300 group-hover:bg-logoIndigo group-hover:shadow-sm"
            >
              <span>Reserve Seat</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export const SpecialEvents = UpcomingEvents;
export default UpcomingEvents;
