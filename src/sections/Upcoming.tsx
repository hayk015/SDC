"use client";
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useNavigation } from '../context/NavigationContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import clsx from 'clsx';

export function Upcoming() {
  const { ref, isVisible } = useScrollReveal(0.15);
  const { navigate } = useNavigation();

  return (
    <section id="upcoming" className="scroll-mt-24 bg-canvas py-14">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <article
          ref={ref}
          className={clsx(
            'grid overflow-hidden rounded-[28px] bg-white shadow-kringle lg:grid-cols-[0.9fr_1.5fr] reveal',
            isVisible && 'visible'
          )}
        >
          <div className="flex flex-col justify-between bg-logoIndigo p-8 text-white">
            <span className="inline-block w-fit rounded-full bg-white/15 px-3.5 py-1 font-mono text-xs uppercase tracking-wider">
              17 FEB · NEXT SESSION
            </span>
            <p className="mt-8 font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl">
              Hack Night
              <br />
              Starters <span className="text-logoMagentaLight">/</span>
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-logoMagentaSoft px-3.5 py-1 font-mono text-xs font-bold text-ink">
                #beginner-friendly
              </span>
              <span className="font-mono text-xs text-inkSoft">White Heron · Maker St. 6 · Garage SC</span>
            </div>

            <ul className="space-y-1.5 text-base text-inkSoft">
              <li>Parties from 2 to 6 builders pairing on rapid sprints</li>
              <li>Entry price 0 Br · Focused 9-minute collaborative rounds</li>
            </ul>

            <div>
              <Button variant="primary" size="md" onClick={() => navigate('contact')}>
                <span>Join The Event</span>
                <ArrowRight size={15} className="ml-1.5" />
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
