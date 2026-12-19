"use client";
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface DeckQuoteItem {
  quote: string;
  name: string;
  role: string;
  image: string;
  color: string;
  ink: string;
}

const DECK_ITEMS: DeckQuoteItem[] = [
  {
    quote:
      'It was awesome! Had an interesting conversation in a pleasant environment, nothing but positive vibes :) Now I build with the same team every week.',
    name: 'Diana',
    role: '2nd Year · AI & ML',
    image: '/images/dharshini-s.jpg',
    color: '#B4ECFF',
    ink: '#110E1B',
  },
  {
    quote:
      'The 9-minute speed coding rounds really work — we matched during the first forge night and shipped our first full-stack product two weeks later.',
    name: 'Marko',
    role: '3rd Year · Full-Stack Web',
    image: '/images/hayakreev-raja.jpg',
    color: '#583DF6',
    ink: '#FFFFFF',
  },
  {
    quote:
      'Going from nervous first-year commits to deploying a live production web app at the Git & Cloud workshop changed how our entire squad builds.',
    name: 'Ananthika C.',
    role: 'Tech Management Lead · SDC CIT',
    image: '/images/ananthika-c.jpg',
    color: '#DFD0FF',
    ink: '#110E1B',
  },
  {
    quote:
      'DSA Dusted broke down 1,000+ LeetCode patterns without the fluff. Having peers from Visa and Aqfer debug with us made interviews feel approachable.',
    name: 'Harish Raja R.',
    role: 'Tech Management Lead · SDC CIT',
    image: '/images/harish-raja-r.jpg',
    color: '#D808C8',
    ink: '#FFFFFF',
  },
  {
    quote:
      'Winning Best Performing Club under Technical & Management Knowledge was a collective win for every builder who showed up on Fridays and shipped.',
    name: 'Theebikasri J.',
    role: 'Executive Director · SDC CIT',
    image: '/images/theebikasri-jagadees.jpg',
    color: '#7020B0',
    ink: '#FFFFFF',
  },
];

const STACK_OFFSETS = [
  { x: 0, y: 0, r: 0 },
  { x: 26, y: 14, r: 4.5 },
  { x: -24, y: 26, r: -5.5 },
  { x: 40, y: 36, r: 8 },
  { x: -36, y: 44, r: -9 },
];

const BASE_ROT = [-1.6, 1.4, -1, 1.8, -1.2];

export function TestimonialDeck() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(680);
  const [order, setOrder] = useState<number[]>(() => DECK_ITEMS.map((_, i) => i));
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [exiting, setExiting] = useState<{ idx: number; dir: number } | null>(null);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);

  const ptrRef = useRef({ startX: 0, lastX: 0, lastT: 0, vel: 0 });
  const lockRef = useRef(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w) setWidth(w);
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), { threshold: 0.25 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const next = (dir = 1) => {
    if (lockRef.current || DECK_ITEMS.length < 2) return;
    lockRef.current = true;
    const topIdx = order[0];
    setExiting({ idx: topIdx, dir });
    setDragX(0);
    window.setTimeout(() => {
      setOrder((prev) => prev.slice(1).concat(prev[0]));
      setExiting(null);
      window.setTimeout(() => {
        lockRef.current = false;
      }, 120);
    }, 420);
  };

  const prev = () => {
    if (lockRef.current || DECK_ITEMS.length < 2) return;
    lockRef.current = true;
    setOrder((p) => [p[p.length - 1]].concat(p.slice(0, -1)));
    window.setTimeout(() => {
      lockRef.current = false;
    }, 450);
  };

  useEffect(() => {
    if (!inView || hovered || dragging || DECK_ITEMS.length < 2) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => {
      if (lockRef.current) return;
      lockRef.current = true;
      const topIdx = order[0];
      setExiting({ idx: topIdx, dir: 1 });
      setDragX(0);
      window.setTimeout(() => {
        setOrder((p) => p.slice(1).concat(p[0]));
        setExiting(null);
        window.setTimeout(() => {
          lockRef.current = false;
        }, 120);
      }, 420);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [order, inView, hovered, dragging]);

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (lockRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    ptrRef.current = {
      startX: e.clientX,
      lastX: e.clientX,
      lastT: performance.now(),
      vel: 0,
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragging) return;
    const now = performance.now();
    const dx = e.clientX - ptrRef.current.startX;
    const dt = Math.max(1, now - ptrRef.current.lastT);
    ptrRef.current.vel = (e.clientX - ptrRef.current.lastX) / dt;
    ptrRef.current.lastX = e.clientX;
    ptrRef.current.lastT = now;
    setDragX(dx);
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    const vel = ptrRef.current.vel;
    if (Math.abs(dragX) > 105 || Math.abs(vel) > 0.65) {
      next(dragX + vel * 100 >= 0 ? 1 : -1);
    } else {
      setDragX(0);
    }
  };

  const compact = width < 560;
  const cardW = compact ? Math.min(width - 28, 440) : Math.min(660, width - 28);
  const cardH = compact ? Math.round(cardW * 0.62) + 290 : 380;
  const deckH = cardH + 64;
  const qSize = compact ? 22 : 28;
  const activePos = order[0] ?? 0;

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex w-full flex-col items-center select-none"
    >
      <div className="relative w-full shrink-0" style={{ height: deckH }} aria-live="polite">
        {DECK_ITEMS.map((item, idx) => {
          const stackPos = order.indexOf(idx);
          const offset = STACK_OFFSETS[Math.min(stackPos, STACK_OFFSETS.length - 1)];
          const baseTilt = BASE_ROT[idx % BASE_ROT.length];
          const isExiting = exiting && exiting.idx === idx;
          const isTop = stackPos === 0;

          let transform = `translate(${offset.x}px, ${offset.y}px) rotate(${offset.r + baseTilt}deg) scale(${1 - stackPos * 0.035})`;
          let transition = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease';
          let opacity = stackPos > 4 ? 0 : 1;

          if (isExiting) {
            transform = `translate(${exiting.dir * (width * 0.9 + 200)}px, -60px) rotate(${exiting.dir * 26}deg)`;
            transition = 'transform 0.45s cubic-bezier(0.55, 0, 0.75, 0.3), opacity 0.45s ease';
            opacity = 0;
          } else if (isTop) {
            transform = `translate(${dragX}px, ${Math.abs(dragX) * -0.06}px) rotate(${baseTilt + dragX * 0.045}deg)`;
            if (dragging) transition = 'none';
          }

          return (
            <figure
              key={item.name}
              aria-hidden={!isTop}
              onPointerDown={isTop ? onPointerDown : undefined}
              onPointerMove={isTop ? onPointerMove : undefined}
              onPointerUp={isTop ? onPointerUp : undefined}
              onPointerCancel={isTop ? onPointerUp : undefined}
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                width: cardW,
                height: cardH,
                marginLeft: -cardW / 2,
                transform,
                transformOrigin: '50% 80%',
                transition,
                opacity,
                zIndex: isExiting ? 50 : DECK_ITEMS.length - stackPos,
                borderRadius: 26,
                background: item.color,
                color: item.ink,
                boxShadow: isTop
                  ? '0 30px 60px -20px rgba(17,14,27,0.34), 0 8px 18px -6px rgba(17,14,27,0.16)'
                  : '0 14px 30px -14px rgba(17,14,27,0.22)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: compact ? 'column' : 'row',
                padding: 14,
                gap: compact ? 16 : 26,
                cursor: isTop ? (dragging ? 'grabbing' : 'grab') : 'default',
                touchAction: isTop ? 'pan-y' : 'auto',
                pointerEvents: isTop ? 'auto' : 'none',
              }}
            >
              <div
                style={{
                  flex: compact ? '0 0 auto' : '0 0 38%',
                  height: compact ? Math.round(cardW * 0.62) : '100%',
                  borderRadius: 16,
                  overflow: 'hidden',
                  background: 'rgba(17,14,27,0.08)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  className="block h-full w-full object-cover object-[50%_22%]"
                />
              </div>

              <div
                className="flex min-w-0 flex-1 flex-col justify-between"
                style={{ padding: compact ? '0 8px 10px' : '18px 18px 14px 0' }}
              >
                <blockquote
                  className="m-0 font-display font-semibold leading-[1.12] tracking-[-0.02em]"
                  style={{ fontSize: qSize }}
                >
                  <span
                    className="block opacity-90"
                    style={{ fontSize: qSize * 2.1, lineHeight: 0.7, height: qSize * 1.0 }}
                  >
                    “
                  </span>
                  {item.quote}
                </blockquote>

                <figcaption className="mt-3 flex flex-col gap-0.5 font-body">
                  <span className="text-[16px] font-semibold">{item.name}</span>
                  <span className="text-[14px] opacity-75">{item.role}</span>
                </figcaption>
              </div>
            </figure>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center gap-5 font-body text-ink">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="flex h-[54px] w-[54px] items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-300 ease-kringle hover:border-ink hover:bg-ink hover:text-white"
        >
          <ArrowLeft size={19} strokeWidth={1.8} />
        </button>

        <span className="min-w-[64px] text-center text-[15px] font-medium tabular-nums">
          0{activePos + 1} / 0{DECK_ITEMS.length}
        </span>

        <button
          type="button"
          onClick={() => next(1)}
          aria-label="Next testimonial"
          className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-logoMagenta text-white transition-all duration-300 ease-kringle hover:bg-logoIndigo hover:scale-105"
        >
          <ArrowRight size={19} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
