"use client";
import { useState } from 'react';
import clsx from 'clsx';

const SNAPSHOT_PHOTOS = [
  {
    src: '/event/inaguration/WhatsApp Image 2026-10-05 at 14.30.20.jpeg',
    alt: 'SDC CIT Inauguration makers',
    rest: { left: 170, top: 100, rot: -7 },
    spread: { left: 0, top: 130, rot: -16 },
    compact: { left: 0, top: 120, rot: -14 },
  },
  {
    src: '/event/skillissues/DAW06183.JPG.jpeg',
    alt: 'Skill Issues coding arena',
    rest: { left: 190, top: 94, rot: 4 },
    spread: { left: 118, top: 92, rot: -5 },
    compact: { left: 56, top: 96, rot: -5 },
  },
  {
    src: '/event/DSADusted/WhatsApp Image 2026-10-05 at 15.10.34.jpeg',
    alt: 'DSA Dusted workshop session',
    rest: { left: 176, top: 104, rot: -3 },
    spread: { left: 242, top: 92, rot: 6 },
    compact: { left: 112, top: 96, rot: 5 },
  },
  {
    src: '/event/git/WhatsApp Image 2026-10-05 at 15.23.24 (1).jpeg',
    alt: 'Git and cloud deployment workshop',
    rest: { left: 186, top: 96, rot: 6 },
    spread: { left: 360, top: 130, rot: 16 },
    compact: { left: 168, top: 120, rot: 14 },
  },
];

export function SnapshotDeck() {
  const [hovered, setHovered] = useState(false);

  return (
    <>
      {/* Desktop Interactive Hover Spread */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative hidden h-[500px] w-[600px] cursor-pointer overflow-visible md:block"
      >
        <div
          className={clsx(
            'absolute left-[236px] z-10 rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-white shadow-card transition-all duration-500 ease-kringle',
            hovered ? 'top-[10px] opacity-0' : 'top-[40px] opacity-100 -rotate-3'
          )}
        >
          Hover to spread
        </div>

        {SNAPSHOT_PHOTOS.map((p, i) => {
          const pos = hovered ? p.spread : p.rest;
          return (
            <div
              key={p.alt}
              style={{
                left: pos.left,
                top: pos.top,
                transform: `rotate(${pos.rot}deg)`,
                zIndex: i + 1,
                transition: 'all 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              className="absolute h-[300px] w-[240px] overflow-hidden rounded-[18px] border-[7px] border-white shadow-[0_24px_40px_-18px_rgba(17,14,27,0.45)]"
            >
              <img src={p.src} alt={p.alt} className="h-full w-full object-cover" />
            </div>
          );
        })}
      </div>

      {/* Compact Mobile Fan */}
      <div className="relative mx-auto h-[350px] w-[340px] md:hidden">
        {SNAPSHOT_PHOTOS.map((p, i) => (
          <div
            key={p.alt}
            style={{
              left: p.compact.left,
              top: p.compact.top,
              transform: `rotate(${p.compact.rot}deg)`,
              zIndex: i + 1,
            }}
            className="absolute h-[215px] w-[170px] overflow-hidden rounded-[18px] border-[6px] border-white shadow-[0_24px_40px_-18px_rgba(17,14,27,0.45)]"
          >
            <img src={p.src} alt={p.alt} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </>
  );
}
