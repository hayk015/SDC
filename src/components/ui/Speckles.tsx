const DOTS: Array<{ x: string; y: string; s: string; c: string }> = [
  { x: '8%', y: '18%', s: '10px', c: '#D8FF62' },
  { x: '22%', y: '72%', s: '7px', c: '#83A13B' },
  { x: '37%', y: '14%', s: '12px', c: '#E1FF66' },
  { x: '55%', y: '80%', s: '8px', c: '#93A7B8' },
  { x: '70%', y: '22%', s: '6px', c: '#767DE2' },
  { x: '84%', y: '64%', s: '11px', c: '#DCFF64' },
  { x: '91%', y: '12%', s: '8px', c: '#D2FF5F' },
  { x: '48%', y: '40%', s: '6px', c: '#A8CE4C' },
]

export function Speckles({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {DOTS.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: d.x,
            top: d.y,
            width: d.s,
            height: d.s,
            backgroundColor: d.c,
          }}
        />
      ))}
    </div>
  )
}