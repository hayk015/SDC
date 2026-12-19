"use client";
import { useState } from 'react';
import { Plus } from 'lucide-react';
import clsx from 'clsx';

export interface DisciplinePanel {
  index: string;
  title: string;
  description: string;
  chips: string[];
  image: string;
  collapsedColor: string;
}

export const SDC_DISCIPLINES: DisciplinePanel[] = [
  {
    index: '01',
    title: 'AI Systems & Agents',
    description:
      'Autonomous coding agents, RAG retrieval engines, and local LLM pipelines built beyond prompt toys.',
    chips: ['PyTorch', 'LangChain', 'RAG', 'FastAPI'],
    image: '/event/DSADusted/WhatsApp Image 2026-10-05 at 15.10.34.jpeg',
    collapsedColor: '#110E1B',
  },
  {
    index: '02',
    title: 'Full-Stack Web',
    description:
      'High-throughput React, Next.js, and Node.js applications shipped live before Friday sprint clocks hit zero.',
    chips: ['React', 'Next.js', 'TypeScript', 'Node.js'],
    image: '/event/skillissues/DAW06183.JPG.jpeg',
    collapsedColor: '#583DF6',
  },
  {
    index: '03',
    title: 'Cloud & DevOps',
    description:
      'Containerized microservices, automated Git-to-cloud pipelines, Redis caching, and resilient architectures.',
    chips: ['Docker', 'CI/CD', 'Redis', 'Kubernetes'],
    image: '/event/git/WhatsApp Image 2026-10-05 at 15.23.24 (1).jpeg',
    collapsedColor: '#D808C8',
  },
  {
    index: '04',
    title: 'Pitch & Tooling',
    description:
      'Developer CLIs, open-source scaffolds, and stage-ready product storytelling that turns ideas into products.',
    chips: ['Rust CLIs', 'Git OSS', 'UI Systems', 'Demos'],
    image: '/event/howtopich/WhatsApp Image 2026-10-05 at 15.17.18.jpeg',
    collapsedColor: '#18A0E0',
  },
];

export function ServicesAccordion() {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Desktop Horizontal Spring Accordion */}
      <div className="hidden lg:flex h-[560px] w-full max-w-[1360px] flex-row items-stretch gap-3">
        {SDC_DISCIPLINES.map((item, idx) => {
          const isOpen = active === idx;
          return (
            <div
              key={item.index}
              onMouseEnter={() => setActive(idx)}
              onClick={() => setActive(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setActive(idx);
              }}
              style={{
                flex: isOpen ? '1 1 0%' : '0 0 180px',
              }}
              className="relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] p-6 transition-[flex] duration-700 ease-kringle"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                className={clsx(
                  'absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-kringle',
                  isOpen ? 'scale-100' : 'scale-110'
                )}
              />

              {/* Collapsed Solid Logo-Color Mask */}
              <div
                className="absolute inset-0 transition-opacity duration-500 ease-kringle"
                style={{
                  backgroundColor: item.collapsedColor,
                  opacity: isOpen ? 0 : 1,
                }}
              />

              {/* Expanded Dark Gradient Shade */}
              <div
                className="absolute inset-0 transition-opacity duration-500 ease-kringle"
                style={{
                  background: 'linear-gradient(180deg, rgba(17,14,27,0.12) 25%, rgba(17,14,27,0.82) 100%)',
                  opacity: isOpen ? 1 : 0,
                }}
              />

              {/* Top Row: Index + Rotating Plus Badge */}
              <div className="relative z-10 flex w-full items-center justify-between">
                <span className="kringle-h4 text-white">{item.index}</span>
                <span
                  className={clsx(
                    'flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition-transform duration-500 ease-kringle',
                    isOpen ? 'rotate-45' : 'rotate-0'
                  )}
                >
                  <Plus size={18} strokeWidth={2} />
                </span>
              </div>

              {/* Bottom Copy */}
              <div className="relative z-10 flex w-full flex-col items-start gap-4">
                <h3
                  className={clsx(
                    'font-display font-semibold text-white transition-all duration-500 ease-kringle',
                    isOpen
                      ? 'text-[36px] leading-[1.08] tracking-[-0.03em]'
                      : 'text-[22px] leading-[1.15] tracking-[-0.02em]'
                  )}
                >
                  {item.title}
                </h3>

                {isOpen && (
                  <>
                    <p className="kringle-body max-w-[420px] text-white/85">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[13px] font-medium text-white backdrop-blur-md"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tablet / Mobile Sticky Rotated Stack */}
      <div className="grid w-full gap-3 sm:grid-cols-2 lg:hidden">
        {SDC_DISCIPLINES.map((item, idx) => {
          const rot = idx % 2 === 0 ? '-1.4deg' : '1.4deg';
          const stickyTop = 88 + idx * 14;
          return (
            <div
              key={item.index}
              style={{
                backgroundColor: item.collapsedColor,
                transform: `rotate(${rot})`,
                top: `${stickyTop}px`,
              }}
              className="sticky flex h-[400px] sm:h-[420px] flex-col justify-between overflow-hidden rounded-[24px] p-5 text-white shadow-kringle"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover opacity-55"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, rgba(17,14,27,0.18) 20%, rgba(17,14,27,0.86) 100%)`,
                }}
              />
              <span className="kringle-h4 relative z-10 text-white">{item.index}</span>
              <div className="relative z-10 flex flex-col gap-3">
                <h3 className="kringle-h3 text-white">{item.title}</h3>
                <p className="kringle-body text-sm text-white/85">{item.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
