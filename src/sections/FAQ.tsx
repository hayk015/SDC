"use client";
import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import clsx from 'clsx';
import { Button } from '../components/ui/Button';
import { useNavigation } from '../context/NavigationContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const QUESTIONS = [
  {
    q: 'WHAT DO YOU TALK ABOUT ON A FORGE NIGHT?',
    a: 'On a forge night, you collaborate on guided coding challenges with your partner. Topics span algorithm sprints, rapid system design, frontend UI sandboxing, and mini-project hacking across chosen stacks.',
  },
  {
    q: 'HOW WILL I KNOW WHO HAS CHOSEN ME?',
    a: 'At the end of the 9-minute pairing rounds, every participant submits their mutual build preferences. If both coders pick each other, our matching algorithm links you via email within 24 hours.',
  },
  {
    q: 'IS IT OK TO BE LATE FOR A FORGE NIGHT?',
    a: 'Being late deprives you of several pairing rounds and leaves one of the participants bored.',
  },
  {
    q: "I'VE PAID FOR THE EVENT, BUT I CAN'T COME, HOW CAN I GET MY CREDIT BACK?",
    a: 'Notify us at least 24 hours before the event to roll your pass over to the following Friday session or receive an instant full refund.',
  },
  {
    q: 'CAN THE EVENT BE CANCELLED?',
    a: 'If severe weather or venue emergencies arise, ticket holders are alerted via email and telegram 3 hours ahead of time with automated full credit reimbursement.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(2);
  const { ref, isVisible } = useScrollReveal(0.12);
  const { navigate } = useNavigation();

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-canvas py-[90px] lg:py-[130px]"
    >
      <div
        ref={ref}
        className={clsx(
          'mx-auto grid max-w-[1360px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.45fr] reveal',
          isVisible && 'visible'
        )}
      >
        {/* Sticky Left Column */}
        <div className="lg:sticky lg:top-[120px]">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
            ( 05 · Questions &amp; Logistics )
          </span>
          <h2 className="kringle-h2 mt-2 text-ink">FAQ</h2>
          <p className="kringle-lead mt-4 max-w-sm text-inkSoft">
            Everything you need to know before walking into your first 9-minute forge night at SDC CIT.
          </p>

          <div className="mt-8 rounded-[24px] bg-canvasAlt p-6">
            <p className="font-display text-lg font-semibold text-ink">
              Do you have any other questions?
            </p>
            <p className="mt-1 text-sm text-inkSoft">
              Reach out to the student leadership team directly or drop a dispatch.
            </p>
            <div className="mt-4">
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigate('contact')}
              >
                <span>Ask A Question</span>
                <ArrowUpRight size={15} className="ml-1.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Hairline Right Accordion List */}
        <ul className="border-t border-ink/15">
          {QUESTIONS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={item.q} className="border-b border-ink/15 py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className="group flex w-full items-center justify-between gap-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg sm:text-xl font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-logoIndigo">
                    {item.q}
                  </span>

                  <span
                    aria-hidden="true"
                    className={clsx(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-kringle',
                      isOpen
                        ? 'rotate-45 border-logoMagenta bg-logoMagenta text-white'
                        : 'border-ink/15 bg-white text-ink group-hover:border-ink'
                    )}
                  >
                    <Plus size={18} />
                  </span>
                </button>

                <div className={clsx('accordion-content', isOpen && 'open')}>
                  <div className="accordion-inner">
                    <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-inkSoft">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
