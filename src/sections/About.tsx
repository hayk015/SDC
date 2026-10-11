"use client";
import clsx from 'clsx'
import { Button } from '../components/ui/Button'
import { PixelHeart, PixelSpark } from '../components/ui/PixelArt'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function About() {
  const { ref: textRef, isVisible: textVisible } = useScrollReveal()
  const { ref: artRef, isVisible: artVisible } = useScrollReveal()

  return (
    <section id="about" className="scroll-mt-24 bg-cream">
      <div className="grid gap-10 px-6 py-10 md:px-10 md:py-16 lg:grid-cols-[1.25fr_1fr] lg:py-20">
        <div ref={textRef} className={clsx('reveal-left', textVisible && 'visible')}>
          <p className="pixel text-[11px] text-ink md:text-xs">About</p>
          <h2 className="h2 mt-3">What Is This?</h2>

          <div className="mt-6 max-w-xl space-y-3 text-sm leading-normal md:text-base">
            <p>
              Speed coding is the way to find a teammate in an era of time
              pressures. The event brings 10 to 20 pairs of makers indoors
              together.
            </p>
            <p>
              Participants socialise to get to know each other better, to see if
              you want to build with them after the event.
            </p>
            <p>
              The participants are divided into partners A and B by lot.
              Communication between partners lasts{' '}
              <span className="bg-lime font-extrabold px-1">9 minutes</span>.
            </p>
            <p className="pixel-vt border-2 border-ink bg-peri p-4 text-lg text-lime md:text-xl shadow-hard">
              &gt; partners.split(&quot;A&quot;, &quot;B&quot;)<br />
              &gt; await board(9 * 60 * 1000)<br />
              &gt; match.build()_ ✓
            </p>
          </div>

          <div className="mt-8">
            <Button variant="secondary" size="md" href="#events">
              Read All
            </Button>
          </div>
        </div>

        <div
          ref={artRef}
          className={clsx(
            'relative flex items-center justify-center reveal-right',
            artVisible && 'visible'
          )}
        >
          <div className="blob-indigo-art relative aspect-square w-full max-w-sm border-[3px] border-ink shadow-hard card-hover">
            <PixelHeart cell="12px" className="absolute left-1/2 top-16 -translate-x-1/2 animate-float" />
            <div style={{ animationDelay: '1s' }} className="absolute bottom-16 left-10">
              <PixelHeart
                cell="7px"
                on="#FFB5F8"
                off="#4542DC"
                className="animate-float"
              />
            </div>
            <div className="absolute right-8 top-8 h-10 w-10 rounded-full border-[3px] border-ink bg-pink animate-pulse-soft" />
            <div
              className="absolute bottom-8 right-12 h-8 w-8 rounded-full border-[3px] border-ink bg-cream animate-pulse-soft"
              style={{ animationDelay: '0.8s' }}
            />
            <div style={{ animationDelay: '1.5s' }} className="absolute right-6 bottom-6">
              <PixelSpark
                cell="5px"
                color="#000000"
                className="animate-pulse-soft"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}