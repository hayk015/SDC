"use client";
import clsx from 'clsx'
import { Button } from '../components/ui/Button'
import { PixelHeart, PixelSpark } from '../components/ui/PixelArt'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Offer() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="join" className="scroll-mt-24 bg-cream">
      <div className="px-6 py-10 md:px-10 md:py-16">
        <div
          ref={ref}
          className={clsx(
            'grid overflow-hidden rounded-[28px] border-[3px] border-ink lg:grid-cols-[1.1fr_0.9fr_1fr] shadow-hard reveal-scale',
            isVisible && 'visible'
          )}
        >
          <div className="relative bg-lime p-6 md:p-10">
            <h2 className="font-display text-2xl font-black uppercase leading-[0.95] tracking-tight md:text-4xl">
              Get Our
              <br />
              Special Offer
              <br />
              Now!
            </h2>
            <p className="mt-4 max-w-sm text-sm font-medium leading-normal md:text-base">
              Invite a friend to join our next event and receive a 20% discount
              each.
            </p>
            <div className="mt-6">
              <Button variant="secondary" size="md" href="#join">
                Sign Up
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-center bg-lime p-6">
            <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-full border-[8px] border-[#AD67A6] bg-pink shadow-hard md:h-52 md:w-52 animate-pulse-soft">
              <div className="text-center">
                <p className="pixel text-2xl md:text-3xl">20%</p>
                <p className="pixel mt-1 text-xl md:text-2xl">OFF</p>
              </div>
            </div>
          </div>

          <div className="blob-darkblue relative border-t-[3px] border-ink lg:border-l-[3px] lg:border-t-0 min-h-[220px]">
            <PixelHeart
              cell="12px"
              on="#92C0E2"
              off="#00192B"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float"
            />
            <PixelSpark
              cell="5px"
              color="#7FAFD1"
              className="absolute right-10 top-10 animate-pulse-soft"
            />
            <div style={{ animationDelay: '1s' }} className="absolute bottom-12 left-10">
              <PixelSpark
                cell="5px"
                color="#275678"
                className="animate-pulse-soft"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}