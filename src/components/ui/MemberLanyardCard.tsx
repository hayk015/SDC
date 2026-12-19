"use client";
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { TeamMember } from '../../data/teamData';
import Lanyard from './Lanyard';
import { useLanyardSlot, useActiveRow } from '../context/LanyardScheduler';
import {
  filterInstagramLinkedIn,
  getDivisionColors,
  hexToRgba,
  loadMemberCardTextures,
  STRAP_COLORS,
} from './lanyardCardUtils';

interface MemberLanyardCardProps {
  member: TeamMember;
}

export function MemberLanyardCard({ member }: MemberLanyardCardProps) {
  const [frontUrl, setFrontUrl] = useState('');
  const [backUrl, setBackUrl] = useState('');
  const [prewarmed, setPrewarmed] = useState(false);
  const [inView, setInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { activeRowTop, setActiveRowTop } = useActiveRow();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setPrewarmed(e.isIntersecting),
      { rootMargin: '800px' }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { rootMargin: '40px 0px 40px 0px' }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!prewarmed || frontUrl) return;
    let cancelled = false;
    loadMemberCardTextures(member).then(({ front, back }) => {
      if (!cancelled) {
        setFrontUrl(front);
        setBackUrl(back);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [member, prewarmed, frontUrl]);

  const colors = getDivisionColors(member.division);
  const strapColor = STRAP_COLORS[member.division] || '#583DF6';

  const getDocTop = () => {
    if (!containerRef.current) return null;
    return Math.round(containerRef.current.getBoundingClientRect().top + window.scrollY);
  };

  const [myDocTop, setMyDocTop] = useState<number | null>(null);

  useEffect(() => {
    const updateTop = () => {
      if (containerRef.current) {
        setMyDocTop(
          Math.round(containerRef.current.getBoundingClientRect().top + window.scrollY)
        );
      }
    };
    const rafId = window.requestAnimationFrame(updateTop);
    window.addEventListener('resize', updateTop);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateTop);
    };
  }, [activeRowTop]);

  const isRowActive =
    activeRowTop !== null && myDocTop !== null
      ? Math.abs(myDocTop - activeRowTop) < 35
      : false;

  const wantsLanyard = inView && (isHovered || isRowActive || isPinned);
  const hasSlot = useLanyardSlot(member.id, wantsLanyard);
  const isLanyardActive = wantsLanyard && hasSlot;

  const socialLinks = filterInstagramLinkedIn(member.socials);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        setIsHovered(true);
        const top = getDocTop();
        if (top !== null) setActiveRowTop(top);
      }}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => {
        const top = getDocTop();
        if (top !== null) setActiveRowTop(top);
        setIsPinned(true);
      }}
      className={clsx(
        'group flex flex-col justify-between overflow-hidden rounded-[24px] border border-ink/12 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-kringle',
        isLanyardActive ? 'bg-[#161326]' : 'bg-white'
      )}
    >
      {isLanyardActive && frontUrl && backUrl ? (
        <div
          style={{
            width: '100%',
            height: 410,
            background: `radial-gradient(circle at 50% 40%, ${hexToRgba(colors.accent, 0.25)} 0%, ${hexToRgba(colors.bg, 0.14)} 48%, #161326 85%)`,
          }}
          className="relative overflow-hidden transition-all duration-300 cursor-grab active:cursor-grabbing"
        >
          <Lanyard
            frontImage={frontUrl}
            backImage={backUrl}
            imageFit="cover"
            cardColor="#F5F4F8"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.14}
            size={0.7}
            anchor="center"
            strapLength={0.38}
            strapColor={strapColor}
            strapWidth={0.55}
            metal="silver"
            gravity={1.25}
            damping={0.52}
            elasticity={0.5}
            breeze={0.14}
            interactive
            intro={false}
          />
        </div>
      ) : (
        <div
          style={{ width: '100%', height: 410 }}
          className="relative flex cursor-pointer items-center justify-center bg-canvasAlt/45 p-5 transition-colors duration-300"
        >
          {frontUrl ? (
            <img
              src={frontUrl}
              alt={`${member.name} ID Card`}
              decoding="sync"
              className="h-full w-auto max-w-full rounded-[14px] object-contain shadow-card"
            />
          ) : (
            <div className="h-14 w-14 rounded-full bg-canvasAlt animate-pulse" />
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-3 border-t border-ink/10 bg-white px-4 py-3.5 text-ink">
        <div>
          <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-ink line-clamp-1">
            {member.name}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-logoIndigo line-clamp-1">
            {member.role}
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-inkSoft line-clamp-1">
            {member.division}
          </p>
        </div>

        {socialLinks.length > 0 && (
          <div className="flex items-center gap-2 border-t border-ink/8 pt-2.5">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-full bg-canvasAlt px-3 py-1 text-[11px] font-semibold text-ink hover:bg-logoIndigo hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
