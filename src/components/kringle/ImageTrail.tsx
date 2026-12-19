"use client";
import { useEffect, useRef } from 'react';

interface ImageTrailProps {
  images: string[];
  size?: number;
  spacing?: number;
  lifetime?: number;
  rotation?: number;
  radius?: number;
  className?: string;
}

export function ImageTrail({
  images,
  size = 190,
  spacing = 110,
  lifetime = 1.35,
  rotation = 10,
  radius = 14,
  className = '',
}: ImageTrailProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef({ images, size, spacing, lifetime, rotation, radius });

  useEffect(() => {
    propsRef.current = { images, size, spacing, lifetime, rotation, radius };
  });

  const imagesKey = images.join('|');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const list = imagesKey.split('|').filter(Boolean);
    list.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    let lastX = -9999;
    let lastY = -9999;
    let index = 0;
    let zCounter = 1;

    const onPointerMove = (e: PointerEvent) => {
      const cfg = propsRef.current;
      const imgs = cfg.images.filter(Boolean);
      if (!imgs.length) return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        lastX = -9999;
        return;
      }

      if (Math.hypot(x - lastX, y - lastY) < cfg.spacing) return;

      const dx = lastX < -999 ? 0 : x - lastX;
      const dy = lastY < -999 ? 0 : y - lastY;
      lastX = x;
      lastY = y;

      const s = cfg.size;
      const card = document.createElement('div');
      const src = imgs[index++ % imgs.length];
      const rot = (Math.random() * 2 - 1) * cfg.rotation;

      card.style.cssText = `
        position: absolute;
        left: ${x - s * 0.5}px;
        top: ${y - s * 0.65}px;
        width: ${s}px;
        height: ${s * 1.25}px;
        border-radius: ${cfg.radius}px;
        background: url("${encodeURI(src)}") center / cover no-repeat;
        pointer-events: none;
        z-index: ${zCounter++};
        will-change: transform, opacity;
        box-shadow: 0 24px 48px rgba(0, 0, 0, 0.32);
      `;

      el.appendChild(card);

      const durationMs = cfg.lifetime * 1000;
      const anim = card.animate(
        [
          { transform: `translate(0px, 0px) scale(0.3) rotate(${rot * 0.3}deg)`, opacity: 0 },
          { transform: `translate(${dx * 0.15}px, ${dy * 0.15}px) scale(1) rotate(${rot}deg)`, opacity: 1, offset: 0.22 },
          { transform: `translate(${dx * 0.5}px, ${dy * 0.5 + 40}px) scale(0.9) rotate(${rot * 1.4}deg)`, opacity: 1, offset: 0.7 },
          { transform: `translate(${dx * 0.6}px, ${dy * 0.6 + 80}px) scale(0.6) rotate(${rot * 1.6}deg)`, opacity: 0 },
        ],
        {
          duration: durationMs,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );
      anim.onfinish = () => card.remove();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      while (el.firstChild) el.removeChild(el.firstChild);
    };
  }, [imagesKey]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none relative h-full w-full overflow-hidden isolate ${className}`}
    />
  );
}
