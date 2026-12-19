"use client";
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X } from 'lucide-react';
import clsx from 'clsx';
import { type TeamMember } from '../../data/teamData';
import Lanyard from './Lanyard';
import {
  filterInstagramLinkedIn,
  getDivisionColors,
  hexToRgba,
  loadMemberCardTextures,
  STRAP_COLORS,
} from './lanyardCardUtils';

interface MemberLanyardModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

function LanyardModalContent({
  member,
  onClose,
}: {
  member: TeamMember;
  onClose: () => void;
}) {
  const [urls, setUrls] = useState<{ front: string; back: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadMemberCardTextures(member).then((res) => {
      if (!cancelled) setUrls(res);
    });
    return () => {
      cancelled = true;
    };
  }, [member]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const colors = getDivisionColors(member.division);
  const strapColor = STRAP_COLORS[member.division] || '#583DF6';
  const socialLinks = filterInstagramLinkedIn(member.socials);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} interactive ID lanyard`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-md animate-fade-in"
    >
      <div className="relative grid w-full max-w-3xl overflow-hidden rounded-[32px] bg-canvas shadow-kringle-lg md:grid-cols-[1.15fr_0.9fr]">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lanyard modal"
          className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white shadow-card transition-transform duration-300 hover:rotate-90 hover:bg-logoMagenta"
        >
          <X size={18} />
        </button>

        {/* Left: Live Interactive 3D Physics Lanyard */}
        <div
          style={{
            backgroundColor: '#161326',
            backgroundImage: `radial-gradient(circle at 50% 44%, ${hexToRgba(colors.accent, 0.22)} 0%, ${hexToRgba(colors.bg, 0.14)} 42%, rgba(22,19,38,0) 72%)`,
          }}
          className="relative h-[400px] sm:h-[460px] md:h-[520px] w-full overflow-hidden cursor-grab active:cursor-grabbing"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />

          <div className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2">
            <div className="h-2.5 w-14 rounded-b-lg border-x border-b border-white/15 bg-ink/90" />
          </div>

          {urls ? (
            <Lanyard
              frontImage={urls.front}
              backImage={urls.back}
              imageFit="cover"
              cardColor="#F5F4F8"
              orientation="portrait"
              finish="glossy"
              cornerRadius={0.14}
              size={0.76}
              anchor="center"
              strapLength={0.34}
              strapColor={strapColor}
              strapWidth={0.58}
              metal="silver"
              gravity={1.25}
              damping={0.52}
              elasticity={0.5}
              breeze={0.14}
              interactive
              intro={false}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-white/75">
              <div className="h-12 w-12 rounded-full border-2 border-white/25 border-t-logoMagenta animate-spin" />
              <span className="font-mono text-xs uppercase tracking-wider">
                Loading 3D Lanyard...
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/55">
              {member.id}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ink/70 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              <span
                className="h-1.5 w-1.5 rounded-full animate-ping"
                style={{ backgroundColor: colors.accent }}
              />
              Drag to swing · Click badge to flip
            </span>
          </div>
        </div>

        {/* Right: Builder Profile + Instagram & LinkedIn Only */}
        <div className="flex flex-col justify-between gap-6 bg-canvas p-7 sm:p-8 text-ink">
          <div>
            <span className="inline-block rounded-full bg-logoLavender px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
              {member.division}
            </span>

            <h2 className="kringle-h3 mt-5 text-ink">{member.name}</h2>
            <p className="mt-1.5 text-sm font-semibold text-logoIndigo">
              {member.role}
            </p>
            <p className="mt-1 font-mono text-xs text-inkSoft">
              {member.program}
            </p>

            <div className="mt-6 border-t border-ink/12 pt-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-inkSoft">
                Connect
              </span>

              {socialLinks.length > 0 ? (
                <div className="mt-3 space-y-2.5">
                  {socialLinks.map((s) => {
                    const isLinkedIn = s.label.toLowerCase().includes('linkedin');
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={clsx(
                          'flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5',
                          isLinkedIn
                            ? 'bg-canvasAlt text-ink hover:bg-logoIndigo hover:text-white'
                            : 'bg-[#FCEAF9] text-ink hover:bg-logoMagenta hover:text-white'
                        )}
                      >
                        <div className="flex items-center gap-3">
                          {isLinkedIn ? (
                            <svg className="h-4 w-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                            </svg>
                          ) : (
                            <svg className="h-4 w-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                          )}
                          <span>{s.label}</span>
                        </div>
                        <ExternalLink size={14} className="opacity-70" />
                      </a>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-2 text-xs text-inkSoft">
                  Official SDC CIT roster member.
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ink/12 pt-4 font-mono text-[10px] uppercase tracking-wider text-inkSoft">
            <span>Student Developers Cell</span>
            <span>CIT Coimbatore</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MemberLanyardModal({ member, onClose }: MemberLanyardModalProps) {
  if (!member || typeof document === 'undefined') return null;
  return createPortal(
    <LanyardModalContent key={member.id} member={member} onClose={onClose} />,
    document.body
  );
}

export default MemberLanyardModal;
