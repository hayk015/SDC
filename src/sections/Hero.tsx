"use client";
import { ArrowUpRight, Hand } from 'lucide-react';
import { TwistRibbon } from '../components/kringle/TwistRibbon';
import { Button } from '../components/ui/Button';
import { useNavigation } from '../context/NavigationContext';
import { EVENT_PHOTOS } from '../data/eventPhotos';

// Curated in-person event shots interleaved across events (excludes dark browser screenshots)
const HERO_RIBBON_IMAGES = [
  EVENT_PHOTOS['event-1']?.[4],
  EVENT_PHOTOS['event-2']?.[0],
  EVENT_PHOTOS['event-3']?.[2],
  EVENT_PHOTOS['event-5']?.[0],
  EVENT_PHOTOS['event-1']?.[6],
  EVENT_PHOTOS['event-4']?.[0],
  EVENT_PHOTOS['event-1']?.[0],
  EVENT_PHOTOS['event-2']?.[2],
  EVENT_PHOTOS['event-1']?.[8],
  EVENT_PHOTOS['event-3']?.[4],
  EVENT_PHOTOS['event-5']?.[5],
  EVENT_PHOTOS['event-1']?.[5],
  EVENT_PHOTOS['event-4']?.[2],
  EVENT_PHOTOS['event-2']?.[4],
  EVENT_PHOTOS['event-1']?.[9],
  EVENT_PHOTOS['event-4']?.[5],
].filter((src): src is string => Boolean(src));

export function Hero() {
  const { navigate } = useNavigation();

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-canvas pt-20 sm:pt-24"
    >
      {/* Full-bleed WebGL2 3D Lemniscate Ribbon wrapping cleanly around sdc */}
      <div className="relative z-0 my-auto flex w-full flex-1 items-center justify-center">
        <div className="h-[56vh] min-h-[380px] max-h-[680px] w-full sm:h-[64vh]">
          <TwistRibbon
            images={HERO_RIBBON_IMAGES}
            wordmark="sdc"
            fontFamily="Bricolage Grotesque"
            fontWeight={700}
            wordmarkColor="#110E1B"
            wordmarkSize={0.56}
            background="#F5F4F8"
            ribbonWidth={0.76}
            cardShape={1.22}
            maxCards={16}
            gap={0.075}
            corners={0.08}
            twists={2}
            depth={1.36}
            baseTiltX={0.28}
            speed={0.34}
            twistDrift={0.2}
            shading={0.42}
            fog={0.38}
            tilt={0.85}
            drag
            scrollBoost={1.8}
            scrollMotion={1}
            intro
          />
        </div>
      </div>

      {/* Clean Kringle-style bottom intro row */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-8 sm:px-8 sm:pb-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-lg">
            <h1 className="kringle-lead font-medium text-ink sm:text-[22px] sm:leading-[1.35]">
              Speed coding, forge nights &amp; production software{' '}
              <span className="text-inkSoft font-normal">
                built by CIT makers — after every sprint, 70%+ keep shipping together.
              </span>
            </h1>
          </div>

          <div className="pointer-events-none hidden items-center gap-2 rounded-full border border-ink/10 bg-white/65 px-4 py-2 text-[13px] font-medium text-ink backdrop-blur-md lg:inline-flex">
            <Hand size={15} strokeWidth={1.8} />
            <span>Drag to pull the ribbon</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate('contact')}
            >
              <span>Join the cell</span>
              <span className="ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white">
                <ArrowUpRight size={15} />
              </span>
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => navigate('events')}
            >
              Explore 06 Events
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
