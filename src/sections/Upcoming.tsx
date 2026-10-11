"use client";
import clsx from 'clsx'
import { Button } from '../components/ui/Button'
import { PixelHeart } from '../components/ui/PixelArt'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Upcoming() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="upcoming" className="scroll-mt-24 bg-cream">
      <div className="px-6 py-10 md:px-10 md:py-14">
        <div className="section-head">
          <h2 className="h2">Upcoming Event</h2>
        </div>

        <article
          ref={ref}
          className={clsx(
            'mt-8 overflow-hidden rounded-[28px] border-2 border-ink bg-cream card-hover reveal',
            isVisible && 'visible'
          )}
        >
          <div className="grid lg:grid-cols-[1fr_1.7fr]">
            <div className="blob-magenta min-h-48 border-b-2 border-ink lg:border-b-0 lg:border-r-2">
              <div className="flex h-full items-center justify-center gap-3 p-8">
                <PixelHeart cell="11px" on="#FFB5F8" off="#52014A" className="animate-float" />
              </div>
            </div>

            <div className="relative flex flex-col gap-2 p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className="day-chip">
                  <span className="pixel text-[10px]">17 FEB</span>
                </span>
                <span className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-creamDeep p-1.5 animate-pulse-soft">
                  <PixelHeart cell="3.5px" on="#FE98F4" off="#F691ED" />
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-black uppercase leading-tight tracking-tight md:text-3xl">
                Hack Night
                <br />
                Starters<span className="text-pink"> /</span>
              </h3>

              <ul className="mt-3 space-y-0.5 text-sm font-medium leading-snug md:text-base">
                <li>Parties from 2 to 6 builders</li>
                <li>Entry price 0 Br · Place /</li>
                <li>White Heron · Maker St. 6</li>
                <li>Garage SC</li>
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <span className="rounded-full border border-ink bg-[#FFFFE6] px-3.5 py-1 text-xs font-bold text-[#FF91F6]">
                  #beginner-friendly
                </span>
                <Button variant="secondary" size="md" href="#join">
                  Join The Event
                </Button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}