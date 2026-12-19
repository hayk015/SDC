"use client";
import { TestimonialDeck } from '../components/kringle/TestimonialDeck';

export function Feedbacks() {
  return (
    <section
      id="feedbacks"
      className="scroll-mt-24 bg-canvasAlt py-[90px] lg:py-[130px]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 pb-12 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
              ( 04 · Builder Voices )
            </span>
            <h2 className="kringle-h2 mt-2 text-ink">Feedbacks</h2>
          </div>
          <p className="kringle-lead max-w-md text-inkSoft">
            Words from CIT makers and leads who met their co-builders inside Friday sprints.
          </p>
        </div>

        <TestimonialDeck />
      </div>
    </section>
  );
}
