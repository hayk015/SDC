"use client";
import { useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Sparkles, Terminal, X } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useNavigation } from '../context/NavigationContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import clsx from 'clsx';

interface UpcomingEventItem {
  chip: string[];
  title: string;
  lines: string[];
  venue: string;
  accent: string;
  badgeText: string;
  raise?: boolean;
}

const UPCOMING_ITEMS: UpcomingEventItem[] = [
  {
    chip: ['25 OCT', '2026'],
    title: 'Talk of Choice',
    lines: ['KEYNOTE: CAREERS IN TECH', 'INDUSTRY PERSPECTIVES'],
    venue: 'Main Auditorium / CIT',
    accent: '#E8F4FA',
    badgeText: '#0B6E9E',
  },
  {
    chip: ['10 NOV', 'ENTRY FREE'],
    title: 'Demo Night & Sprint',
    lines: ['SDC SPEED CODING SHOWCASE', 'LIVE PRODUCT PITCHES'],
    venue: 'Innovation Lab / SDC',
    accent: '#F7EBF6',
    badgeText: '#9E0592',
    raise: true,
  },
  {
    chip: ['26 NOV', '7 PM'],
    title: 'Prize Quiz & Hackathon',
    lines: ['ALL AND EVERYTHING', 'TEAMS OF 2 OR MORE', 'CASH PRIZES & MERCH'],
    venue: 'CIT Main Block',
    accent: '#EFEAF8',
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
      className="relative overflow-hidden scroll-mt-24 bg-[#161326] py-[90px] text-white lg:py-[130px]"
    >
      {/* Subtle Logo-Palette Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[380px] w-[380px] rounded-full opacity-15 blur-[130px]"
        style={{ background: '#D808C8' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-[340px] w-[340px] rounded-full opacity-15 blur-[130px]"
        style={{ background: '#583DF6' }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-logoCyanLight animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-logoSky">
                SDC CIT // Next Sessions
              </span>
            </div>
            <h2 className="kringle-h2 mt-4 text-white">Upcoming Sprints</h2>
            <p className="kringle-lead mt-3 max-w-2xl text-white/70">
              Upcoming build sprints, hackathons, demo nights, and tech sessions planned for the term.
              Register early to lock in a seat.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-xs uppercase tracking-wider text-logoSky">
            <Calendar size={14} />
            <span>2026–27 Calendar</span>
          </div>
        </div>

        {/* Featured Next Up Banner: Hack Night Starters */}
        <div className="mt-10 grid items-center gap-6 rounded-[28px] border border-white/15 bg-white/[0.06] p-6 sm:p-8 backdrop-blur-md lg:grid-cols-[1.2fr_auto]">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-logoMagenta px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                17 FEB · NEXT UP
              </span>
              <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-[11px] text-logoSky">
                #beginner-friendly
              </span>
              <span className="font-mono text-[11px] text-white/60">
                Free Entry · SDC Maker Lab / CIT
              </span>
            </div>
            <h3 className="kringle-h3 pt-1 text-white">
              Hack Night Starters <span className="text-logoMagentaLight">/</span>
            </h3>
            <p className="kringle-body max-w-2xl text-white/75">
              Parties from 2 to 6 builders pairing up across guided system design, frontend sandboxing, and rapid mini-project hacks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="md"
              onClick={() => openRsvp('Hack Night Starters')}
            >
              <span>Join the Event</span>
              <ArrowUpRight size={16} className="ml-1.5" />
            </Button>
          </div>
        </div>

        {/* 3-Column Kringle Elevation Grid */}
        <div
          ref={ref}
          className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14"
        >
          {UPCOMING_ITEMS.map((item, i) => (
            <article
              key={item.title}
              className={clsx(
                'group flex flex-col justify-between rounded-[28px] bg-canvas p-7 sm:p-8 text-ink shadow-kringle-lg transition-all duration-500 ease-kringle hover:-translate-y-2 reveal',
                item.raise && 'md:-translate-y-4',
                isVisible && 'visible',
                `stagger-${i + 1}`
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {item.chip.map((c) => (
                      <span
                        key={c}
                        style={{
                          backgroundColor: item.accent,
                          color: item.badgeText,
                        }}
                        className="rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <Terminal size={16} className="text-inkSoft/60" />
                </div>

                <h3 className="kringle-h3 mt-6 text-ink">{item.title}</h3>

                <div className="mt-4 space-y-1.5 border-t border-ink/10 pt-4 text-xs sm:text-sm font-medium uppercase tracking-wide text-inkSoft">
                  {item.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p className="pt-1 font-semibold text-logoIndigo">{item.venue}</p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-3 border-t border-ink/10 pt-5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-inkSoft">
                  <Sparkles size={13} className="text-logoMagenta" />
                  SDC CIT Track
                </span>

                <button
                  type="button"
                  onClick={() => openRsvp(item.title)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors duration-300 group-hover:bg-logoIndigo"
                >
                  <span>Reserve Seat</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md animate-fade-in"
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

export const SpecialEvents = UpcomingEvents;
export default UpcomingEvents;
