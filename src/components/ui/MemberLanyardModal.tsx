"use client";
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { type TeamMember } from '../../data/teamData';
import Lanyard from './Lanyard';
import {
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
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [onClose]);

  const colors = getDivisionColors(member.division);
  const strapColor = STRAP_COLORS[member.division] || '#583DF6';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} interactive 3D ID lanyard`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0A16]/80 backdrop-blur-lg animate-fade-in"
    >
      {/* Subtle Ambient Logo Spotlight behind the Lanyard */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 transition-opacity duration-700"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 48%, ${hexToRgba(colors.accent, 0.22)} 0%, ${hexToRgba(colors.bg, 0.14)} 28%, transparent 62%)`,
        }}
      />

      {/* Minimal Top Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lanyard"
        className="fixed right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:rotate-90 hover:bg-logoMagenta hover:border-logoMagenta active:scale-95"
      >
        <X size={20} />
      </button>

      {/* Full-Height Lanyard Card Stage (Alone, No Side Panel) */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"
      >
        {urls ? (
          <div className="h-full w-full max-w-[920px] animate-lanyard-drop">
            <Lanyard
              frontImage={urls.front}
              backImage={urls.back}
              imageFit="cover"
              cardColor="#F5F4F8"
              orientation="portrait"
              finish="glossy"
              cornerRadius={0.14}
              size={0.62}
              anchor="center"
              strapLength={0.32}
              strapColor={strapColor}
              strapWidth={0.56}
              metal="silver"
              gravity={1.35}
              damping={0.44}
              elasticity={0.62}
              breeze={0.22}
              interactive
              intro={false}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 text-white/80">
            <div className="h-12 w-12 rounded-full border-2 border-white/25 border-t-logoMagenta animate-spin" />
            <span className="font-mono text-xs uppercase tracking-wider">
              Loading 3D Lanyard...
            </span>
          </div>
        )}
      </div>

      {/* Minimal Bottom Interaction Hint */}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2">
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-ink/70 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-white/85 backdrop-blur-md">
          <span
            className="h-1.5 w-1.5 rounded-full animate-ping"
            style={{ backgroundColor: colors.accent }}
          />
          Drag to swing · Click badge to flip · Esc to close
        </span>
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
