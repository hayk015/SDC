"use client";
import { useRef, useState } from 'react';

interface StickerItem {
  label: string;
  bg: string;
  ink: string;
  initX: number;
  initY: number;
  rot: number;
  width: number;
}

const INITIAL_STICKERS: StickerItem[] = [
  { label: 'Show up, ship code.', bg: '#D808C8', ink: '#FFFFFF', initX: 5, initY: 12, rot: -8, width: 320 },
  { label: 'Stuck last week? Help today.', bg: '#B4ECFF', ink: '#110E1B', initX: 36, initY: 18, rot: 6, width: 340 },
  { label: 'Fun is a feature.', bg: '#DFD0FF', ink: '#110E1B', initX: 68, initY: 10, rot: -4, width: 310 },
  { label: '9-minute build sprints.', bg: '#18A0E0', ink: '#FFFFFF', initX: 16, initY: 56, rot: 5, width: 320 },
  { label: 'Open source by default.', bg: '#583DF6', ink: '#FFFFFF', initX: 52, initY: 58, rot: -6, width: 350 },
];

export function StickerBoard() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [offsets, setOffsets] = useState<Array<{ x: number; y: number }>>(() =>
    INITIAL_STICKERS.map(() => ({ x: 0, y: 0 }))
  );
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const dragState = useRef<{ idx: number; startX: number; startY: number; baseX: number; baseY: number } | null>(null);

  const onDown = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setActiveIdx(idx);
    dragState.current = {
      idx,
      startX: e.clientX,
      startY: e.clientY,
      baseX: offsets[idx].x,
      baseY: offsets[idx].y,
    };
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragState.current;
    if (!st) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    setOffsets((prev) =>
      prev.map((o, i) => (i === st.idx ? { x: st.baseX + dx, y: st.baseY + dy } : o))
    );
  };

  const onUp = () => {
    dragState.current = null;
    setActiveIdx(null);
  };

  return (
    <div
      ref={boardRef}
      className="relative h-[540px] sm:h-[480px] w-full overflow-hidden rounded-[32px] border border-dashed border-white/25"
    >
      {INITIAL_STICKERS.map((s, idx) => {
        const off = offsets[idx];
        const isDragging = activeIdx === idx;
        return (
          <div
            key={s.label}
            onPointerDown={(e) => onDown(idx, e)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            style={{
              left: `${s.initX}%`,
              top: `${s.initY}%`,
              maxWidth: '82%',
              width: s.width,
              backgroundColor: s.bg,
              color: s.ink,
              transform: `translate(${off.x}px, ${off.y}px) rotate(${isDragging ? 0 : s.rot}deg) scale(${
                isDragging ? 1.06 : 1
              })`,
              transition: isDragging ? 'none' : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              zIndex: isDragging ? 30 : idx + 1,
            }}
            className="absolute flex cursor-grab active:cursor-grabbing select-none items-center justify-center rounded-full px-6 py-5 sm:px-8 sm:py-6 text-center shadow-[0_18px_30px_-12px_rgba(0,0,0,0.45)] touch-none"
          >
            <span className="font-display text-[22px] sm:text-[28px] font-semibold leading-[1.1] tracking-[-0.03em]">
              {s.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
