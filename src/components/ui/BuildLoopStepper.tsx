"use client";
import { useState, useEffect } from 'react'
import clsx from 'clsx'
import { BookOpen, Rocket, Users, Globe, Play, Pause, RotateCcw, CheckCircle2 } from 'lucide-react'

const LOOP_STEPS = [
  {
    id: 'learn',
    stepNumber: '01',
    title: 'Learn something focused.',
    tagline: 'Targeted Engineering Fundamentals',
    description:
      'Zero-fluff technology fundamentals. No 40-slide theoretical lectures — we zoom directly into the exact concepts, libraries, and patterns needed to build.',
    accent: 'bg-lime',
    borderColor: 'border-ink',
    textColor: 'text-ink',
    icon: BookOpen,
    badge: '30 MIN SPRINT',
    terminalCmd: 'node concepts.js --focus="React-Fiber & Node-EventLoop"',
    terminalOut: '✓ Fundamentals primed. Ready for build stage.',
  },
  {
    id: 'build',
    stepNumber: '02',
    title: 'Build something with it immediately.',
    tagline: 'Instant Code Execution',
    description:
      'Hands on keyboards from minute one. We turn fresh understanding into working software right away. Every single sprint ends with a running, functioning code deliverable.',
    accent: 'bg-pink',
    borderColor: 'border-ink',
    textColor: 'text-ink',
    icon: Rocket,
    badge: 'HANDS-ON SHIP',
    terminalCmd: 'npm run build && node server.js --cluster --port=3000',
    terminalOut: '🚀 Server online: http://localhost:3000 [STATUS: READY]',
  },
  {
    id: 'review',
    stepNumber: '03',
    title: 'Review it with your peers.',
    tagline: 'Architectural Peer Audits',
    description:
      'Honest pull request reviews, benchmark tests, and security critiques. If you are stuck, a peer who conquered it last week steps in to guide your approach.',
    accent: 'bg-sky',
    borderColor: 'border-ink',
    textColor: 'text-ink',
    icon: Users,
    badge: 'PEER CRITIQUE',
    terminalCmd: 'gh pr review 128 --approve -c "Refactored cleanly, ready to ship"',
    terminalOut: '✨ 2 Peer Approvals. All CI/CD checks passing.',
  },
  {
    id: 'showcase',
    stepNumber: '04',
    title: 'Showcase the result publicly.',
    tagline: 'Public Visibility & Proof of Work',
    description:
      'Deploy to live URLs, publish open source repositories, and demo the product to peers and mentors. Visible proof of work before your first job interview.',
    accent: 'bg-peri',
    borderColor: 'border-ink',
    textColor: 'text-cream',
    icon: Globe,
    badge: 'PUBLIC DEMO',
    terminalCmd: 'curl -sI https://sdc-cit.org/demo | grep "HTTP/2 200"',
    terminalOut: '🌐 Live URL broadcasted across campus demo stream.',
  },
]

export function BuildLoopStepper() {
  const [activeStep, setActiveStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  // Auto-cycle through the 4 steps of the loop
  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % LOOP_STEPS.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [isPlaying])

  const step = LOOP_STEPS[activeStep]

  return (
    <div className="w-full rounded-[36px] border-[3px] border-ink bg-cream p-6 shadow-hard md:p-8">
      {/* Header with Title & Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink pb-5">
        <div>
          <span className="pixel text-[9px] text-peri font-bold md:text-[10px]">
            THE SDC OPERATING SYSTEM // ALGORITHM
          </span>
          <h3 className="font-display text-2xl font-black uppercase tracking-tight md:text-3xl text-ink">
            Our Method: The Loop
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-creamDeep px-3 py-1.5 text-xs font-bold uppercase transition hover:bg-lime shadow-[2px_2px_0_#000] active:scale-95"
            title={isPlaying ? 'Pause auto-cycle' : 'Resume auto-cycle'}
          >
            {isPlaying ? (
              <>
                <Pause size={14} />
                <span className="font-mono text-[10px]">Pause</span>
              </>
            ) : (
              <>
                <Play size={14} />
                <span className="font-mono text-[10px]">Play Loop</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveStep(0)
              setIsPlaying(true)
            }}
            className="flex items-center gap-1 rounded-full border-2 border-ink bg-creamDeep p-1.5 text-xs transition hover:bg-pink shadow-[2px_2px_0_#000] active:scale-95"
            title="Restart Loop"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* 4 Interactive Step Selector Cards */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {LOOP_STEPS.map((s, idx) => {
          const isActive = activeStep === idx
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActiveStep(idx)
                setIsPlaying(false)
              }}
              className={clsx(
                'group relative flex flex-col justify-between rounded-[20px] border-2 border-ink p-4 text-left transition-all duration-200 shadow-hard-soft hover:-translate-y-1',
                isActive
                  ? `${s.accent} ring-2 ring-ink ring-offset-2 scale-[1.02]`
                  : 'bg-creamDeep hover:bg-white'
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={clsx(
                    'font-mono text-xs font-black px-2 py-0.5 rounded-md border border-ink',
                    isActive ? 'bg-ink text-cream' : 'bg-white text-ink'
                  )}
                >
                  {s.stepNumber}
                </span>
                <s.icon
                  size={18}
                  className={clsx(
                    'transition-transform group-hover:scale-110',
                    isActive && s.textColor === 'text-cream' ? 'text-cream' : 'text-ink'
                  )}
                />
              </div>

              <div className="mt-4">
                <h4
                  className={clsx(
                    'font-display text-sm font-black uppercase leading-tight',
                    isActive && s.textColor === 'text-cream' ? 'text-cream' : 'text-ink'
                  )}
                >
                  {s.title}
                </h4>
                <p
                  className={clsx(
                    'mt-1 font-mono text-[10px]',
                    isActive && s.textColor === 'text-cream'
                      ? 'text-cream/80'
                      : 'text-inkSoft/70'
                  )}
                >
                  {s.tagline}
                </p>
              </div>

              {/* Active animated indicator bar */}
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                <div
                  className={clsx(
                    'h-full transition-all duration-300',
                    isActive
                      ? isPlaying
                        ? 'w-full bg-ink animate-pulse'
                        : 'w-full bg-ink'
                      : 'w-0'
                  )}
                />
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Phase Deep Dive & Live React/Node Terminal Box */}
      <div className="mt-6 grid gap-6 rounded-[28px] border-2 border-ink bg-[#1714B0] p-6 text-cream shadow-hard lg:grid-cols-[1.2fr_1fr] items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="pixel text-[9px] text-lime">
              PHASE {step.stepNumber} {'//'} ACTIVE RUNTIME
            </span>
            <span className="rounded-full border border-white/30 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-cream">
              {step.badge}
            </span>
          </div>

          <h4 className="mt-3 font-display text-2xl font-black uppercase text-cream md:text-3xl">
            {step.title}
          </h4>

          <p className="mt-3 text-sm leading-relaxed text-[#DCDAFF] md:text-base">
            {step.description}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-lime">
            <CheckCircle2 size={16} />
            <span>Every session, sprint, and workshop follows this rhythm.</span>
          </div>
        </div>

        {/* Live Terminal / Code Runner Preview */}
        <div className="rounded-[20px] border-2 border-white/20 bg-ink/90 p-4 font-mono text-xs shadow-hard">
          <div className="flex items-center justify-between border-b border-white/20 pb-2.5 mb-3 text-[10px] text-cream/70">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-pink inline-block" />
              <span className="h-2 w-2 rounded-full bg-lime inline-block" />
              <span className="h-2 w-2 rounded-full bg-sky inline-block" />
            </div>
            <span className="font-bold text-cream">sdc-loop-engine v2.6.0</span>
          </div>

          <div className="space-y-2 text-[11px]">
            <p className="text-lime">$ {step.terminalCmd}</p>
            <p className="text-cream/90">&gt; {step.terminalOut}</p>
            <div className="pt-2 border-t border-white/10 text-[10px] text-[#AEADFF] flex items-center justify-between">
              <span>STATUS: NOMINAL</span>
              <span className="text-lime animate-pulse">● STEP ACTIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Loop Footer: "Then start again." */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[20px] border-2 border-ink bg-lime px-5 py-3.5 shadow-hard-soft">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink">
            <RotateCcw size={16} className="animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div>
            <span className="font-display text-sm font-black uppercase text-ink">
              Then start again.
            </span>
            <p className="text-xs font-medium text-inkSoft">
              Continuous iterations build engineers who ship before their first interview.
            </p>
          </div>
        </div>

        <span className="pixel text-[9px] text-ink font-bold">
          CYCLE → BUILD → DEMO → REPEAT
        </span>
      </div>
    </div>
  )
}
