"use client";
import { useState } from 'react'
import clsx from 'clsx'
import { Button } from '../components/ui/Button'
import { PixelDoodle } from '../components/ui/PixelArt'
import { useScrollReveal } from '../hooks/useScrollReveal'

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
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(2) // Question 3 open by default as in prototype
  const { ref, isVisible } = useScrollReveal()

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i))
  }

  return (
    <section id="faq" className="scroll-mt-24 border-b-2 border-ink bg-cream px-6 py-10 md:px-10 md:py-14">
      <div
        ref={ref}
        className={clsx(
          'grid gap-10 lg:grid-cols-[1fr_1.5fr] reveal',
          isVisible && 'visible'
        )}
      >
        <div>
          <h2 className="h2">FAQ</h2>
          <div className="relative mt-8 aspect-square w-full max-w-[280px]">
            <div className="blob-indigo-art absolute inset-0 border-[3px] border-ink opacity-90 shadow-hard" />
            <PixelDoodle
              cell="11px"
              on="#3633CE"
              off="#A9D7FB"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float"
            />
          </div>
        </div>

        <div>
          <ul className="space-y-3">
            {QUESTIONS.map((item, i) => {
              const isOpen = openIndex === i
              return (
                <li
                  key={item.q}
                  className={clsx(
                    'overflow-hidden rounded-[28px] border-2 border-ink bg-cream transition-all duration-300 card-hover',
                    isOpen && 'shadow-hard'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base font-extrabold uppercase leading-snug tracking-tight md:text-lg">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={clsx(
                        'pixel shrink-0 text-[10px] text-ink transition-transform duration-300',
                        isOpen && 'rotate-45'
                      )}
                    >
                      {isOpen ? '[-]' : '[+]'}
                    </span>
                  </button>
                  <div className={clsx('accordion-content', isOpen && 'open')}>
                    <div className="accordion-inner">
                      <p className="mx-6 mb-5 rounded-[20px] bg-peri px-5 py-4 text-sm leading-normal text-[#E9E8FF] md:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="font-display text-lg font-extrabold uppercase tracking-tight md:text-xl">
              Do you have any other questions?
            </p>
            <Button variant="secondary" size="lg" href="#join">
              Ask A Question
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}