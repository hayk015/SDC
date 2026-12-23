"use client";
import { ArrowDown, ArrowUpRight, Hand } from 'lucide-react';
import { CharRevealWord, ManifestoPill } from '../components/kringle/CharReveal';
import { TwistRibbon } from '../components/kringle/TwistRibbon';
import { Button } from '../components/ui/Button';
import { useNavigation } from '../context/NavigationContext';
import { EVENT_PHOTOS } from '../data/eventPhotos';
import { useScrollReveal } from '../hooks/useScrollReveal';
import clsx from 'clsx';

const ABOUT_RIBBON_IMAGES = [
  'event-1',
  'event-2',
  'event-3',
  'event-4',
  'event-5',
  'event-6',
].flatMap((id) => {
  const photos = EVENT_PHOTOS[id] ?? [];
  return photos.length > 3 ? photos.slice(1, 4) : photos;
});

function revealWords(phrase: string, baseDelay: number) {
  const words = phrase.split(' ');
  return words.map((w, i) => (
    <span key={`${w}-${i}`} className="inline-block mr-[0.26em]">
      <CharRevealWord word={w} startDelay={baseDelay + i * 0.045} charStagger={0.018} />
    </span>
  ));
}

export function About() {
  const { navigate } = useNavigation();
  const { ref, isVisible } = useScrollReveal(0.15);

  const pill1 = encodeURI(EVENT_PHOTOS['event-1']?.[0] ?? '/images/logo.png');
  const pill2 = encodeURI(EVENT_PHOTOS['event-2']?.[0] ?? '/images/logo.png');
  const pill3 = encodeURI(EVENT_PHOTOS['event-4']?.[0] ?? '/images/logo.png');

  return (
    <section id="about" className="scroll-mt-28 overflow-x-clip bg-canvas py-[90px] lg:py-[130px]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-ink/12 pb-5">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
            ( 01 · What Is This )
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-logoMagenta">
            Speed Coding · CIT
          </span>
        </div>

        {/* Kringle Kinetic Char-Reveal Manifesto */}
        <div className="mt-10 sm:mt-14">
          <h2 className="font-display text-[clamp(34px,5.2vw,68px)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
            {revealWords('Speed coding', 0.02)}
            <ManifestoPill
              src={pill1}
              alt="SDC Inauguration makers"
              delay={0.08}
              className="mr-[0.24em] rotate-[-2deg] border border-ink/10 shadow-card"
            />
            {revealWords('is how makers find their crew', 0.14)}
            <ManifestoPill
              src={pill2}
              alt="Skill Issues sprint"
              delay={0.22}
              className="mr-[0.24em] rotate-[2deg] border border-ink/10 shadow-card"
            />
            {revealWords('for 9-minute sprints, live code &', 0.28)}
            <ManifestoPill
              src={pill3}
              alt="DSA Challenge builders"
              delay={0.36}
              className="mr-[0.22em] rotate-[-2deg] border border-ink/10 shadow-card"
            />
            {revealWords('shipped systems.', 0.42)}
          </h2>
        </div>
      </div>

      {/* Kringle-inspired Interactive 3D Twisting Ribbon Showcase */}
      <div className="relative mt-12 w-full sm:mt-16">
        <div className="relative mx-auto h-[52vh] min-h-[340px] max-h-[600px] w-full sm:h-[62vh]">
          <TwistRibbon
            images={ABOUT_RIBBON_IMAGES}
            wordmark="about"
            fontFamily="Bricolage Grotesque"
            fontWeight={700}
            wordmarkColor="#110E1B"
            wordmarkSize={0.72}
            background="#F5F4F8"
            ribbonWidth={0.86}
            cardShape={0.76}
            gap={0.06}
            corners={0.06}
            twists={2}
            depth={1.15}
            speed={0.35}
            twistDrift={0.25}
            shading={0.44}
            fog={0.35}
            tilt={0.95}
            drag
            scrollBoost={1.8}
            scrollMotion={1.15}
            scrollMode="section"
            intro
            introOnView
          />
        </div>

        {/* Kringle-style minimal drag & scroll cue */}
        <div className="pointer-events-none mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-5 pt-2 sm:px-8">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/60 px-4 py-2 text-[13px] font-medium text-ink backdrop-blur-md">
            <Hand size={16} strokeWidth={1.8} className="text-ink" />
            <span>Drag to pull the ribbon</span>
          </div>

          <div className="hidden items-center gap-2.5 text-[13px] font-medium text-inkSoft sm:inline-flex">
            <span>Scroll to twist</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 text-ink">
              <ArrowDown size={14} strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* Two-column Speed Coding details + Code Snippet */}
        <div
          ref={ref}
          className={clsx(
            'mt-14 grid items-center gap-10 border-t border-ink/12 pt-12 lg:grid-cols-[1.15fr_0.85fr] reveal',
            isVisible && 'visible'
          )}
        >
          <div className="space-y-4">
            <p className="kringle-lead text-inkSoft">
              Speed coding is the way to find a teammate in an era of time
              pressures. The event brings <strong className="text-ink">10 to 20 pairs of makers</strong> indoors
              together to code, debug, and test compatibility first-hand.
            </p>
            <p className="kringle-body text-inkSoft">
              Participants are divided into partners A and B by lot. Focused
              communication between partners lasts{' '}
              <span className="inline-block rounded-full bg-logoMagentaSoft px-3 py-0.5 font-semibold text-ink">
                9 minutes
              </span>{' '}
              per round before rotating stacks and partners.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
              <Button variant="primary" size="md" onClick={() => navigate('team')}>
                <span>Meet the 32 Builders</span>
                <ArrowUpRight size={16} className="ml-1.5" />
              </Button>
              <Button variant="ghost" size="md" onClick={() => navigate('events')}>
                Browse 06 Events
              </Button>
            </div>
          </div>

          {/* Code card styled in logo indigo-to-magenta spectrum */}
          <div className="relative">
            <div className="overflow-hidden rounded-[28px] bg-ink p-6 sm:p-8 text-white shadow-kringle-lg">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-logoMagenta" />
                  <span className="h-3 w-3 rounded-full bg-logoIndigo" />
                  <span className="h-3 w-3 rounded-full bg-logoCyan" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                  speed-pair.ts
                </span>
              </div>

              <pre className="mt-5 overflow-x-auto font-mono text-sm sm:text-base leading-relaxed text-logoLavender">
                <code>
                  {`> partners.split("A", "B")\n`}
                  {`> await board(9 * 60 * 1000)\n`}
                  <span className="text-logoCyanLight">{`> match.build()_ `}</span>
                  <span className="inline-block rounded bg-logoMagenta px-2 py-0.5 text-xs font-bold text-white">
                    70%+ STAY
                  </span>
                </code>
              </pre>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/60">
                <span>10–20 Pairs / Session</span>
                <span className="font-mono text-logoSky">SDC CIT Protocol</span>
              </div>
            </div>

            <div className="pointer-events-none mt-4 inline-flex sm:mt-0 sm:absolute sm:-bottom-4 sm:right-4 rotate-[-3deg] items-center gap-2 rounded-full bg-logoCyan px-4 py-2 text-xs font-bold text-white shadow-kringle">
              9-min rounds · real teammates
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
