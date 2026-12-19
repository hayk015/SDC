"use client";
import { ArrowUpRight } from 'lucide-react';
import { TwistRibbon } from '../components/kringle/TwistRibbon';
import { Button } from '../components/ui/Button';
import { useNavigation } from '../context/NavigationContext';
import { EVENT_PHOTOS } from '../data/eventPhotos';

const HERO_RIBBON_IMAGES = [
  'event-1',
  'event-2',
  'event-3',
  'event-4',
  'event-5',
  'event-6',
]
  .flatMap((id) => (EVENT_PHOTOS[id] ?? []).slice(0, 2))
  .map((src) => encodeURI(src));

export function Hero() {
  const { navigate } = useNavigation();

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-canvas pt-20 sm:pt-24"
    >
      {/* Full-width WebGL2 3D Lemniscate Ribbon matching Kringle proportions */}
      <div className="relative z-0 mx-auto my-auto flex w-full max-w-[1360px] flex-1 items-center justify-center px-3 sm:px-6">
        <div className="h-[46vh] min-h-[340px] max-h-[560px] w-full sm:h-[54vh]">
          <TwistRibbon
            images={HERO_RIBBON_IMAGES}
            wordmark="sdc"
            fontFamily="Bricolage Grotesque, Inter, sans-serif"
            fontWeight={700}
            wordmarkColor="#110E1B"
            wordmarkSize={0.78}
            background="#F5F4F8"
            ribbonWidth={0.86}
            cardShape={0.78}
            gap={0.06}
            corners={0.06}
            twists={2}
            depth={1.15}
            speed={0.32}
            twistDrift={0.25}
            shading={0.38}
            fog={0.35}
            tilt={0.85}
            drag
            scrollBoost={2}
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
