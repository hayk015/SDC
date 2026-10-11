"use client";
import { Speckles } from '../components/ui/Speckles'

const BAND = [
  'SDC CIT*',
  'SDC CIT*',
  'SDC CIT*',
  'SDC CIT*',
  'SDC CIT*',
  'SDC CIT*',
]

export function Divider() {
  return (
    <section aria-hidden="true" className="relative overflow-hidden bg-lime border-y-2 border-ink">
      <Speckles />
      <div className="flex items-center overflow-hidden py-9 select-none">
        <div className="marquee-track">
          {[...BAND, ...BAND, ...BAND].map((w, i) => (
            <span
              key={i}
              className="pixel flex items-center gap-8 px-6 text-[13px] text-ink whitespace-nowrap md:text-lg"
            >
              {w}
              <span className="text-[#767DE2]">*</span>
            </span>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-[20%] bottom-3 h-3 rounded-full bg-[#93A7B8]/60 blur-[2px]" />
    </section>
  )
}