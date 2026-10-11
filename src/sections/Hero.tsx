"use client";
import { Button } from '../components/ui/Button'
import { PixelHeart, PixelSpark } from '../components/ui/PixelArt'
const sdcLogo = '/images/logo.png'

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-sky">
      <div className="grid items-center gap-8 px-6 py-12 md:px-10 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div>
          <div
            className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 shadow-[2px_2px_0_#000] animate-fade-in"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="flex h-5 w-5 shrink-0 items-center justify-center">
              <img src={sdcLogo} alt="SDC" className="h-full w-full object-contain" />
            </div>
            <span className="pixel text-[9px] text-ink md:text-[10px] tracking-wider font-bold">
              STUDENT DEVELOPERS CELL / SDC CIT
            </span>
          </div>
          <h1
            className="mt-5 font-display text-5xl font-black leading-[0.92] uppercase tracking-tight sm:text-6xl md:text-7xl lg:text-8xl opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
          >
            Speed
            <br />
            Coding<span className="text-pink">.</span>
          </h1>
          <p
            className="mt-6 max-w-md text-base leading-snug text-ink md:text-lg opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.35s', animationFillMode: 'forwards' }}
          >
            Join us and find lots of interesting people to build, hack and ship
            with.
          </p>
          <p
            className="mt-4 max-w-md text-base font-bold md:text-lg opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
          >
            After the event, more than{' '}
            <span className="bg-pink px-1.5 py-0.5">70% of coders</span> keep building
            with the teammate they matched.
          </p>
          <div
            className="mt-8 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.65s', animationFillMode: 'forwards' }}
          >
            <Button variant="primary" size="md" href="#join">
              Sign Up
            </Button>
          </div>
        </div>

        <div
          className="relative hidden items-center justify-center md:flex opacity-0 animate-scale-in"
          style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
        >
          <div className="blob-indigo-art relative h-72 w-full max-w-sm border-[3px] border-ink md:h-96 shadow-hard card-hover">
            <PixelHeart
              cell="14px"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float"
            />
            <div className="absolute right-6 top-8 h-12 w-12 rounded-full border-[3px] border-ink bg-pink animate-pulse-soft" />
            <div
              className="absolute bottom-10 left-8 h-9 w-9 rounded-full border-[3px] border-ink bg-cream animate-pulse-soft"
              style={{ animationDelay: '1s' }}
            />
            <div style={{ animationDelay: '0.5s' }} className="absolute right-12 bottom-12">
              <PixelSpark
                cell="5px"
                color="#FFB5F8"
                className="animate-pulse-soft"
              />
            </div>
            <div style={{ animationDelay: '1.5s' }} className="absolute left-14 top-10">
              <PixelSpark
                cell="5px"
                color="#000000"
                className="animate-pulse-soft"
              />
            </div>
            <div
              className="absolute -left-7 -top-5 rotate-[-6deg] border-[3px] border-ink bg-lime px-4 py-3 shadow-hard transition-transform duration-300 hover:rotate-0"
            >
              <span className="pixel text-[10px]">FIND YOUR MATCH</span>
            </div>

            <div
              className="absolute -right-5 -bottom-5 rotate-[5deg] flex items-center gap-2.5 rounded-2xl border-[3px] border-ink bg-white p-2.5 shadow-hard transition-transform duration-300 hover:rotate-0 hover:scale-105"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-creamDeep p-1 shadow-[1px_1px_0_#000]">
                <img src={sdcLogo} alt="SDC CIT Official" className="h-full w-full object-contain animate-float" />
              </div>
              <div className="leading-tight pr-1">
                <p className="pixel text-[9px] font-bold text-ink">OFFICIAL</p>
                <p className="pixel text-[8px] text-peri font-bold">CIT CELL</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}