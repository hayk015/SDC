"use client";
import { useMemo } from 'react'
import { EventAccordionShowcase } from '../components/events/EventAccordionShowcase'
import { UpcomingEvents } from '../sections/SpecialEvents'
import { useNavigation } from '../context/NavigationContext'
import {
  Sparkles,
  ArrowDown,
} from 'lucide-react'
import { DriftWall } from '../components/ui/DriftWall'
import type { DriftWallItem } from '../components/ui/DriftWall'
import { ORDERED_EVENTS } from '../data/eventsData'
import { EventDetailPage } from './EventDetailPage'

// ── Main event photos (one representative "hero" per event, for DriftWall) ─────
// Inauguration
const inag1 = '/event/inaguration/WhatsApp Image 2026-10-05 at 14.30.20.jpeg'
const inag3 = '/event/inaguration/WhatsApp Image 2026-10-05 at 14.36.49.jpeg'
const inag5 = '/event/inaguration/WhatsApp Image 2026-10-05 at 14.41.35.jpeg'
const inag7 = '/event/inaguration/WhatsApp Image 2026-10-05 at 14.43.12.jpeg'
const inag9 = '/event/inaguration/WhatsApp Image 2026-10-05 at 14.45.38.jpeg'
const inag11 = '/event/inaguration/WhatsApp Image 2026-10-05 at 14.50.47.jpeg'

// Skill Issues
const skill1 = '/event/skillissues/DAW06183.JPG.jpeg'
const skill3 = '/event/skillissues/WhatsApp Image 2026-10-05 at 15.05.40.jpeg'
const skill5 = '/event/skillissues/WhatsApp Image 2026-10-05 at 15.06.54.jpeg'
const skill7 = '/event/skillissues/WhatsApp Image 2026-10-05 at 15.08.17.jpeg'

// DSA Dusted
const dusted1 = '/event/DSADusted/WhatsApp Image 2026-10-05 at 14.43.12.jpeg'
const dusted3 = '/event/DSADusted/WhatsApp Image 2026-10-05 at 15.10.34.jpeg'
const dusted5 = '/event/DSADusted/WhatsApp Image 2026-10-05 at 15.11.50.jpeg'

// DSA Challenge
const challenge1 = '/event/DSAChallenge/WhatsApp Image 2026-10-05 at 15.13.17.jpeg'
const challenge3 = '/event/DSAChallenge/WhatsApp Image 2026-10-05 at 15.14.47.jpeg'
const challenge5 = '/event/DSAChallenge/WhatsApp Image 2026-10-05 at 15.15.16.jpeg'

// How to Pitch
const pitch1 = '/event/howtopich/WhatsApp Image 2026-10-05 at 15.17.18.jpeg'
const pitch3 = '/event/howtopich/WhatsApp Image 2026-10-05 at 15.21.16.jpeg'
const pitch5 = '/event/howtopich/WhatsApp Image 2026-10-05 at 15.22.10.jpeg'

// Git & Deployment
const git1 = '/event/git/WhatsApp Image 2026-10-05 at 15.23.24 (1).jpeg'
const git2 = '/event/git/WhatsApp Image 2026-10-05 at 15.23.24.jpeg'
const git3 = '/event/git/WhatsApp Image 2026-10-05 at 15.23.25.jpeg'

// ── Map event id → slug ────────────────────────────────────────────────────────
const EVENT_ID_TO_SLUG: Record<string, string> = {
  'event-1': 'inauguration',
  'event-2': 'skill-issues',
  'event-3': 'dsa-dusted',
  'event-4': 'dsa-challenge',
  'event-5': 'how-to-pitch-without-an-idea',
  'event-6': 'git-and-production-deployment-workshop',
}

// ── Drift wall photo pool, tagged per event ────────────────────────────────────
const DRIFT_PHOTOS: { image: string; eventId: string; title: string }[] = [
  // Inauguration
  { image: inag1, eventId: 'event-1', title: 'Inauguration – Launch Ceremony' },
  { image: inag3, eventId: 'event-1', title: 'Inauguration – Milestone Showcase' },
  { image: inag5, eventId: 'event-1', title: 'Inauguration – Keynote Address' },
  { image: inag7, eventId: 'event-1', title: 'Inauguration – Felicitation' },
  { image: inag9, eventId: 'event-1', title: 'Inauguration – Appointment Letters' },
  { image: inag11, eventId: 'event-1', title: 'Inauguration – Group Photo' },

  // Skill Issues
  { image: skill1, eventId: 'event-2', title: 'Skill Issues – Arena Setup' },
  { image: skill3, eventId: 'event-2', title: 'Skill Issues – Team Battle' },
  { image: skill5, eventId: 'event-2', title: 'Skill Issues – Code Debug Round' },
  { image: skill7, eventId: 'event-2', title: 'Skill Issues – Winners' },

  // DSA Dusted
  { image: dusted1, eventId: 'event-3', title: 'DSA Dusted – Workshop Session' },
  { image: dusted3, eventId: 'event-3', title: 'DSA Dusted – Problem Solving' },
  { image: dusted5, eventId: 'event-3', title: 'DSA Dusted – Speaker Q&A' },

  // DSA Challenge
  { image: challenge1, eventId: 'event-4', title: 'DSA Challenge – Contest Live' },
  { image: challenge3, eventId: 'event-4', title: 'DSA Challenge – Coding Round' },
  { image: challenge5, eventId: 'event-4', title: 'DSA Challenge – Leaderboard' },

  // How to Pitch
  { image: pitch1, eventId: 'event-5', title: 'How to Pitch – Keynote' },
  { image: pitch3, eventId: 'event-5', title: 'How to Pitch – Interactive Session' },
  { image: pitch5, eventId: 'event-5', title: 'How to Pitch – Audience Q&A' },

  // Git & Deployment
  { image: git1, eventId: 'event-6', title: 'Git Workshop – Hands-on Coding' },
  { image: git2, eventId: 'event-6', title: 'Git Workshop – Live Deployment' },
  { image: git3, eventId: 'event-6', title: 'Git Workshop – Group Session' },
]

export function EventsPage() {
  const { activeEventSlug, openEvent } = useNavigation()

  // Build DriftWall items: clicking any photo opens its dedicated separate event page!
  const driftItems: DriftWallItem[] = useMemo(
    () =>
      DRIFT_PHOTOS.map((p) => {
        const slug = EVENT_ID_TO_SLUG[p.eventId] || 'inauguration'
        return {
          image: p.image,
          title: p.title,
          onClick: () => openEvent(slug),
        }
      }),
    [openEvent]
  )

  // If a specific event is active in navigation, render its dedicated separate page!
  if (activeEventSlug) {
    return <EventDetailPage slug={activeEventSlug} />
  }

  return (
    <div className="bg-cream">
      {/* ═══════════════════════════════════════════════════════════════════════
          DRIFT WALL HERO — Immersive 3D photo wall of all SDC events
          High visibility, crisp contrast, hover-pause, click to open event
       ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative border-b-2 border-ink bg-[#060010] overflow-hidden">
        {/* DriftWall fills this container with full brightness */}
        <div style={{ height: 620 }} className="relative">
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

          {/* Floating Top Control HUD — Does NOT obscure photos in the center */}
          <div className="pointer-events-none absolute top-5 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-cream/95 px-4 py-2 shadow-hard backdrop-blur-md">
              <span className="flex h-3 w-3 rounded-full bg-lime border border-ink animate-pulse" />
              <span className="pixel text-[10px] md:text-xs text-ink font-bold">
                SDC CIT // LIVE EVENT ARCHIVES
              </span>
              <span className="hidden sm:inline-block rounded-full bg-pink px-2 py-0.5 font-mono text-[9px] font-bold text-ink border border-ink">
                {ORDERED_EVENTS.length} EVENTS
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border-2 border-ink bg-ink/90 px-3.5 py-1.5 text-cream shadow-hard backdrop-blur-md">
              <Sparkles size={13} className="text-lime animate-spin-slow" />
              <span className="pixel text-[8px] md:text-[9px] text-lime">
                HOVER TO PAUSE • CLICK PHOTO TO OPEN EVENT
              </span>
            </div>
          </div>

          {/* Floating Bottom Quick Jump Bar */}
          <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-3">
            {/* Quick jump pills */}
            <div className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-2xl border-2 border-ink bg-cream/95 p-2 shadow-hard backdrop-blur-md">
              <span className="pixel text-[8px] text-inkSoft uppercase px-2 hidden md:inline">
                QUICK JUMP:
              </span>
              {ORDERED_EVENTS.map((ev) => (
                <button
                  key={ev.id}
                  onClick={() => openEvent(ev.slug)}
                  className="rounded-lg border border-ink bg-white px-2.5 py-1 text-[10px] font-bold text-ink hover:bg-lime hover:scale-105 active:scale-95 transition-all shadow-[1px_1px_0px_#000]"
                >
                  <span className="pixel text-[8px] text-peri mr-1">0{ev.order}</span>
                  <span>{ev.shortTitle.replace(/^\d+\.\s*/, '')}</span>
                </button>
              ))}
            </div>

            {/* Scroll Down Hint Button */}
            <div className="pointer-events-auto">
              <button
                onClick={() => {
                  const el = document.getElementById('ordered-events')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="flex items-center gap-2 rounded-2xl border-2 border-ink bg-lime px-4 py-2 text-ink shadow-hard hover:bg-pink hover:-translate-y-0.5 transition-all font-display text-xs font-black uppercase"
                aria-label="Scroll to events list"
              >
                <span>Browse All</span>
                <ArrowDown size={14} className="animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          OFFICIAL SDC EVENT ARCHIVES — ACCORDION GALLERY WITH STROKEMATION & TYPEWRITER
          Interactive expanding gallery with StrokeText and TextType automation
       ═══════════════════════════════════════════════════════════════════════ */}
      <section
        id="ordered-events"
        className="scroll-mt-16 border-b-2 border-ink bg-cream px-4 py-12 sm:px-6 md:px-10 md:py-16"
      >
        <EventAccordionShowcase onOpenEvent={openEvent} />
      </section>


      {/* Upcoming Events */}
      <UpcomingEvents />
    </div>
  )
}
export default EventsPage
