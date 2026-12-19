"use client";
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Events } from '../sections/Events';
import { ServicesAccordion } from '../components/kringle/ServicesAccordion';
import { SpecialEvents } from '../sections/SpecialEvents';
import { FAQ } from '../sections/FAQ';

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Events />

      {/* 03 · Capabilities & Technical Domains (Kringle 4-Panel Accordion) */}
      <section className="scroll-mt-24 bg-canvasAlt py-[90px] lg:py-[130px]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 pb-10 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
                ( 03 · Domains We Ship )
              </span>
              <h2 className="kringle-h2 mt-2 text-ink">Things we build</h2>
            </div>
            <p className="kringle-lead max-w-md text-inkSoft">
              Four core engineering guilds inside SDC CIT — hover or tap a track to inspect stacks.
            </p>
          </div>

          <ServicesAccordion />
        </div>
      </section>

      <SpecialEvents />
      <FAQ />
    </>
  );
}
