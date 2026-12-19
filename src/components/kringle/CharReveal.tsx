"use client";
import { useEffect, useRef, useState } from 'react';

interface CharRevealWordProps {
  word: string;
  startDelay?: number;
  charStagger?: number;
  className?: string;
}

export function CharRevealWord({
  word,
  startDelay = 0,
  charStagger = 0.014,
  className = '',
}: CharRevealWordProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkVisible = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.98 && r.bottom > 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || checkVisible()) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px' }
    );
    io.observe(el);

    const onScroll = () => {
      if (checkVisible()) {
        io.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <span ref={ref} className={`inline-block whitespace-nowrap ${className}`}>
      {Array.from(word).map((ch, idx) => (
        <span
          key={idx}
          className={`char-reveal ${visible ? 'is-visible' : ''}`}
          style={{
            animationDelay: `${Math.min(0.45, startDelay + idx * charStagger).toFixed(3)}s`,
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

interface MediaPillProps {
  src: string;
  alt: string;
  delay?: number;
  className?: string;
}

export function ManifestoPill({ src, alt, delay = 0.1, className = '' }: MediaPillProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const checkVisible = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.98 && r.bottom > 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || checkVisible()) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`pill-pop relative inline-block h-[40px] w-[82px] overflow-hidden rounded-full border border-[#110E1B]/10 shadow-sm sm:h-[58px] sm:w-[118px] lg:h-[72px] lg:w-[150px] align-middle ${
        visible ? 'is-visible' : ''
      } ${className}`}
      style={{ animationDelay: `${Math.min(0.35, delay)}s` }}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-center"
      />
    </span>
  );
}
