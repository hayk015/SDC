const HEART = [
  '011000000110',
  '011011000110',
  '111111111111',
  '111111111111',
  '111111111111',
  '011111111110',
  '011111111110',
  '001111111100',
  '001111111100',
  '000111111000',
  '000011110000',
  '000001100000',
]

export function PixelHeart({
  cell = '8px',
  on = '#FE98F4',
  off = '#52014A',
  className = '',
}: {
  cell?: string
  on?: string
  off?: string
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`grid w-fit [grid-template-columns:repeat(12,minmax(0,1fr))] ${className}`}
    >
      {HEART.join('')
        .split('')
        .map((v, i) => (
          <span
            key={i}
            className="aspect-square"
            style={{
              width: cell,
              backgroundColor: v === '1' ? on : off,
            }}
          />
        ))}
    </div>
  )
}

const SPARK = [
  '000000',
  '000100',
  '001110',
  '000100',
  '101001',
  '010010',
]

export function PixelSpark({
  cell = '4px',
  color = '#767DE2',
  className = '',
}: {
  cell?: string
  color?: string
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`grid w-fit [grid-template-columns:repeat(6,minmax(0,1fr))] ${className}`}
    >
      {SPARK.join('')
        .split('')
        .map((v, i) => (
          <span
            key={i}
            className="aspect-square"
            style={{ width: cell, backgroundColor: v === '1' ? color : 'transparent' }}
          />
        ))}
    </div>
  )
}

const DIANA = [
  '0001111111110000',
  '0011111111111000',
  '0011111111111100',
  '0111111111111110',
  '0111111111111111',
  '1111111111111111',
  '1110111111011111',
  '1110011111001111',
  '1110111111011111',
  '1111111111111111',
  '1111111111111111',
  '1111110111011111',
  '0111111001111110',
  '0111111111111110',
  '0011111111111100',
  '0001111111111000',
]

const MARKO = [
  '0000001111000000',
  '0000111111110000',
  '0001111111111000',
  '0011111111111100',
  '0111111111111110',
  '1111111111111111',
  '1111111111111111',
  '1110111111011111',
  '1110011111001111',
  '1110111111011111',
  '1111111111111111',
  '1111111011111111',
  '0111111111111110',
  '0111111111111110',
  '0011111111111100',
  '0001111111111000',
]

export function PixelPortrait({
  variant,
  className = '',
}: {
  variant: 'pink' | 'blue'
  className?: string
}) {
  const rows = variant === 'pink' ? DIANA : MARKO
  const on = variant === 'pink' ? '#FFB5F8' : '#A9D7FB'
  const off = variant === 'pink' ? '#7D1773' : '#2F5E80'
  return (
    <div
      aria-hidden="true"
      className={`aspect-square w-full border-2 border-ink bg-cream p-2 ${className}`}
    >
      <div
        className="h-full w-full [grid-template-columns:repeat(16,minmax(0,1fr))] grid"
        style={{ backgroundColor: off }}
      >
        {rows
          .join('')
          .split('')
          .map((v, i) => (
            <span
              key={i}
              className="aspect-square h-full w-full"
              style={{ backgroundColor: v === '1' ? on : off }}
            />
          ))}
      </div>
    </div>
  )
}

const DOODLE = [
  '0011100000111000',
  '0100010001000100',
  '1111111111111111',
  '1011110110111101',
  '1111111111111111',
  '0111111111111110',
  '0011111111111100',
  '0001111111111000',
  '0000111111110000',
  '0000011111100000',
  '0000001111000000',
  '0000000110000000',
]

export function PixelDoodle({
  cell = '7px',
  on = '#8A87FF',
  off = '#A9D7FB',
  className = '',
}: {
  cell?: string
  on?: string
  off?: string
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`grid w-fit [grid-template-columns:repeat(16,minmax(0,1fr))] ${className}`}
    >
      {DOODLE.join('')
        .split('')
        .map((v, i) => (
          <span
            key={i}
            className="aspect-square"
            style={{ width: cell, backgroundColor: v === '1' ? on : off }}
          />
        ))}
    </div>
  )
}