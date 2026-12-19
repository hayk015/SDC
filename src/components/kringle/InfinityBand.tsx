"use client";
import { useEffect, useId, useMemo, useRef, useState } from 'react';

interface InfinityBandProps {
  text?: string;
  onClick?: () => void;
  bandColor?: string;
  textColor?: string;
  fontSize?: number;
  bandWidth?: number;
  speed?: number;
  hoverBoost?: number;
  scrollBoost?: number;
  className?: string;
}

const W = 1000;
const H = 520;

function buildLemniscatePath(vertical: boolean): string {
  const cx = W / 2;
  const cy = H / 2;
  let d = '';
  for (let i = 0; i <= 360; i++) {
    const a = (i / 360) * Math.PI * 2 + Math.PI / 2;
    const s = Math.sin(a);
    const c = Math.cos(a);
    const denom = 1 + s * s;
    const xVal = (430 * c) / denom;
    const yVal = (430 * s * c * 1.18) / denom;
    const px = vertical ? H / 2 + yVal : cx + xVal;
    const py = vertical ? W / 2 + xVal : cy + yVal;
    d += (i === 0 ? 'M' : 'L') + px.toFixed(2) + ' ' + py.toFixed(2) + ' ';
  }
  return d + 'Z';
}

export function InfinityBand({
  text = 'Let’s build something new ✦ sdcofficial@cit.edu.in ✦ ',
  onClick,
  bandColor = '#D808C8',
  textColor = '#FFFFFF',
  fontSize = 32,
  bandWidth = 64,
  speed = 60,
  hoverBoost = 3,
  scrollBoost = 1,
  className = '',
}: InfinityBandProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const hoveredRef = useRef(false);

  const [isVertical, setIsVertical] = useState(false);
  const [metrics, setMetrics] = useState({ count: 10, spacing: 0, unitLen: 0 });
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const pathId = `inf-${rawId}`;
  const gradId = `inf-grad-${rawId}`;

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0) {
        setIsVertical(rect.height > rect.width * 1.15);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pathD = useMemo(() => buildLemniscatePath(isVertical), [isVertical]);

  useEffect(() => {
    const pathEl = pathRef.current;
    const textEl = measureRef.current;
    if (!pathEl || !textEl) return;

    const recalc = () => {
      const totalLen = pathEl.getTotalLength();
      const unitWidth = textEl.getComputedTextLength();
      if (!totalLen || !unitWidth) return;
      const count = Math.max(1, Math.round(totalLen / unitWidth));
      const unitLen = totalLen / count;
      const glyphs = Math.max(1, Array.from(text).length);
      const spacing = (unitLen - unitWidth) / glyphs;
      setMetrics({ count, spacing, unitLen });
    };

    recalc();
    document.fonts?.ready?.then(recalc).catch(() => {});
    const timer = window.setTimeout(recalc, 600);
    return () => window.clearTimeout(timer);
  }, [text, fontSize, isVertical]);

  useEffect(() => {
    if (!metrics.unitLen) return;
    const tp = textPathRef.current;
    if (!tp) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastT = performance.now();
    let offset = 0;
    let boost = 1;
    let scrollVel = 0;
    let lastScroll = window.scrollY;

    const onScroll = () => {
      const nowY = window.scrollY;
      scrollVel += Math.abs(nowY - lastScroll) * 0.02 * scrollBoost;
      lastScroll = nowY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const targetBoost = hoveredRef.current ? Math.max(1, hoverBoost) : 1;
      boost += (targetBoost - boost) * 0.06;
      scrollVel *= 0.92;
      const v = reduced ? 0 : speed * (boost + Math.min(4, scrollVel));
      offset -= v * dt;
      const m = metrics.unitLen;
      offset = ((offset % m) + m) % m;
      tp.setAttribute('startOffset', String(offset - m));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [metrics.unitLen, speed, hoverBoost, scrollBoost]);

  const repeatedText = useMemo(() => {
    let out = '';
    for (let i = 0; i < metrics.count + 1; i++) out += text;
    return out;
  }, [text, metrics.count]);

  return (
    <div
      ref={wrapperRef}
      onClick={onClick}
      onMouseEnter={() => { hoveredRef.current = true; }}
      onMouseLeave={() => { hoveredRef.current = false; }}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
      className={`relative h-full w-full min-h-[120px] select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <svg
        viewBox={isVertical ? '0 0 520 1000' : '0 0 1000 520'}
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        className="block overflow-visible"
        aria-label={text}
        role="img"
      >
        <defs>
          <path id={pathId} ref={pathRef} d={pathD} />
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={bandColor} />
            <stop offset="50%" stopColor="#583DF6" />
            <stop offset="100%" stopColor="#18A0E0" />
          </linearGradient>
        </defs>
        <path
          d={pathD}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={bandWidth}
          strokeLinejoin="round"
        />
        <text
          ref={measureRef}
          x={-9999}
          y={-9999}
          style={{
            fontFamily: '"Bricolage Grotesque", sans-serif',
            fontWeight: 600,
            fontSize,
            visibility: 'hidden',
          }}
        >
          {text}
        </text>
        <text
          fill={textColor}
          dominantBaseline="central"
          style={{
            fontFamily: '"Bricolage Grotesque", sans-serif',
            fontWeight: 600,
            fontSize,
            letterSpacing: `${metrics.spacing}px`,
            whiteSpace: 'pre',
          }}
        >
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset={-metrics.unitLen}>
            {repeatedText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
