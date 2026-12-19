"use client";
import { ArrowUpRight, Calendar, Sparkles, Terminal } from 'lucide-react';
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
                Entry 0 Br · White Heron / Maker Lab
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
            <Button variant="secondary" size="md" onClick={() => navigate('contact')}>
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
                  onClick={() => navigate('contact')}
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
    </section>
  );
}

export const SpecialEvents = UpcomingEvents;
export default UpcomingEvents;
