"use client";
import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { ORDERED_EVENTS } from '../../data/eventsData';
import { EVENT_PHOTOS } from '../../data/eventPhotos';
import AccordionGallery, { type AccordionGalleryItem } from '../ui/AccordionGallery';
import { StrokeText } from '../ui/StrokeText';
import { TextType } from '../ui/TextType';

interface EventAccordionShowcaseProps {
  onOpenEvent: (slug: string) => void;
}

export function EventAccordionShowcase({ onOpenEvent }: EventAccordionShowcaseProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items: AccordionGalleryItem[] = ORDERED_EVENTS.map((ev) => {
    const photos = EVENT_PHOTOS[ev.id] || [];
    return {
      image: encodeURI(photos[0] || ''),
      label: ev.shortTitle.replace(/^\d+\.\s*/, ''),
      subtitle: `${ev.dateLabel} · ${ev.category}`,
      badge: `EVENT 0${ev.order}`,
      order: ev.order,
    };
  });

  const activeEvent = ORDERED_EVENTS[selectedIndex] || ORDERED_EVENTS[0];

  const dynamicTypingTexts = [
    activeEvent.tagline,
    `Keynote & Lead: ${activeEvent.speakersOrLead}`,
    `${activeEvent.stats[0]?.label || 'Attendance'}: ${activeEvent.stats[0]?.value || '100%'}`,
    activeEvent.description.slice(0, 140) + '...',
  ];

  return (
    <div className="flex w-full flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-ink/12 pb-6 md:flex-row md:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink shadow-hard-soft">
              <Sparkles size={12} className="text-logoPurple" />
              <span>Official Event Archives</span>
            </span>
            <span className="font-mono text-xs text-inkSoft">CIT SDC CHAPTER</span>
          </div>

          <h2 className="kringle-h3 text-ink">Interactive Event Gallery</h2>
          <p className="mt-1 font-mono text-xs text-inkSoft sm:text-sm">
            Hover over any archive strip to expand and inspect telemetry.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenEvent(activeEvent.slug)}
          className="inline-flex items-center gap-2 self-start rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-logoIndigo active:scale-95 md:self-auto"
        >
          <span>Open {activeEvent.shortTitle.replace(/^\d+\.\s*/, '')}</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Accordion Gallery */}
      <div className="rounded-[28px] bg-white p-3 sm:p-4 shadow-card">
        <AccordionGallery
          items={items}
          defaultIndex={selectedIndex}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#7020B0"
          overlayColor="#161326"
          textColor="#ffffff"
          grayscale
          showLabels
          duration={0.6}
          parallax={0.5}
          tilt={6}
          stagger={0.06}
          height={440}
          gap={10}
          radius={18}
          orientation="horizontal"
          onSelect={(idx) => setSelectedIndex(idx)}
        />
      </div>

      {/* Dynamic Event Details & Telemetry Console */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-[28px] bg-white p-6 shadow-card sm:p-8 lg:col-span-7">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-logoLavender px-3 py-1 font-mono text-[11px] font-semibold text-ink">
                0{activeEvent.order} {'//'} {activeEvent.category.toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-3 py-1 font-mono text-xs text-inkSoft">
                <Calendar size={13} className="text-logoIndigo" />
                {activeEvent.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-3 py-1 font-mono text-xs text-inkSoft">
                <MapPin size={13} className="text-logoMagenta" />
                CIT Campus
              </span>
            </div>

            <div className="flex min-h-[84px] items-center overflow-hidden">
              <StrokeText
                text={activeEvent.title.toUpperCase()}
                strokeColor="#583DF6"
                fillColor="#110E1B"
                strokeWidth={1.6}
                drawDuration={1.1}
                fillDelay={0.25}
                stagger={0.04}
                trigger="mount"
                fillMode="wipe"
                fontSize={40}
                fontWeight={800}
                letterSpacing={-1.5}
              />
            </div>

            <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-wide text-logoPurple sm:text-sm">
              {activeEvent.tagline}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-ink/10 pt-6">
            <div className="rounded-2xl bg-canvas p-3.5">
              <span className="font-mono text-[10px] uppercase text-inkSoft">
                {activeEvent.stats[0]?.label || 'METRIC'}
              </span>
              <p className="mt-1 font-display text-base font-bold text-ink">
                {activeEvent.stats[0]?.value || '100+'}
              </p>
            </div>
            <div className="rounded-2xl bg-canvas p-3.5">
              <span className="font-mono text-[10px] uppercase text-inkSoft">SPEAKER</span>
              <p className="mt-1 font-display text-xs font-bold text-ink line-clamp-1">
                {activeEvent.speakersOrLead}
              </p>
            </div>
            <div className="rounded-2xl bg-canvas p-3.5">
              <span className="font-mono text-[10px] uppercase text-inkSoft">CATEGORY</span>
              <p className="mt-1 font-display text-xs font-bold text-logoIndigo">
                {activeEvent.category.toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[28px] bg-[#161326] p-6 text-white shadow-kringle sm:p-8 lg:col-span-5">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-3">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-logoCyanLight animate-pulse" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-logoSky">
                  Telemetry Console
                </span>
              </div>
              <span className="font-mono text-[10px] text-white/55">
                EVENT 0{activeEvent.order}
              </span>
            </div>

            <div className="flex min-h-[130px] items-start py-2">
              <TextType
                texts={dynamicTypingTexts}
                typingSpeed={45}
                deletingSpeed={30}
                pauseDuration={2200}
                showCursor
                cursorCharacter="▌"
                className="font-mono text-xs leading-relaxed text-logoLavender sm:text-sm"
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {activeEvent.highlights.slice(0, 3).map((hl, i) => (
                <span
                  key={i}
                  className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/85"
                >
                  {hl}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3 border-t border-white/15 pt-4 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenEvent(activeEvent.slug)}
              className="flex w-full flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-all hover:bg-logoLavender active:scale-95"
            >
              <span>Explore Full Report</span>
              <ExternalLink size={13} />
            </button>

            <span className="text-center font-mono text-[10px] text-white/60">
              Event #{activeEvent.order} of {ORDERED_EVENTS.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventAccordionShowcase;
