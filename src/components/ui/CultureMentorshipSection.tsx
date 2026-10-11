"use client";
import { useState } from 'react'
import clsx from 'clsx'
import {
  Flame,
  HeartHandshake,
  TrendingUp,
  Bug,
  CheckCircle2,
  GitPullRequest,
  Users2,
  Sparkles,
} from 'lucide-react'

const MENTOR_SCENARIOS = [
  {
    id: 'react-loop',
    title: 'React 18 State Desync & Hook Loop',
    category: 'React / Frontend',
    juniorProblem: 'Junior member stuck: Component infinitely re-rendering inside useEffect.',
    seniorFix: 'Senior (who hit this exact bug last week) joins pairing channel with screen share.',
    solutionCode: `// Fixed: memoized callback & stable dependency\nconst handleData = useCallback((payload) => {\n  setNodes((prev) => [...prev, payload]);\n}, []);`,
    resolutionTime: 'Resolved in 4 mins',
    impact: 'PR approved & component renders in 0.8ms',
    tag: 'REACT 18',
  },
  {
    id: 'node-stream',
    title: 'Node.js Memory Pressure & Event Loop Lag',
    category: 'Node.js / Backend',
    juniorProblem: 'Junior member stuck: Buffer overflow during 50MB CSV telemetry upload.',
    seniorFix: 'Peer suggests Node.js stream pipeline instead of reading entire buffer to RAM.',
    solutionCode: `// Fixed: stream pipeline with backpressure handling\nimport { pipeline } from 'node:stream/promises';\nawait pipeline(req, parseCSV(), dbStream);`,
    resolutionTime: 'Resolved in 7 mins',
    impact: 'Server RAM drop from 1.2GB down to 34MB',
    tag: 'NODE.JS',
  },
  {
    id: 'git-merge',
    title: 'Upstream Merge Conflict on Feature Branch',
    category: 'Git & Open Source',
    juniorProblem: 'First-year student stuck: 12 file conflicts during upstream rebase.',
    seniorFix: 'Club maintainer hops on Discord to walk through interactive rebase step-by-step.',
    solutionCode: `git fetch upstream\ngit rebase -i upstream/main\n# Resolved conflicts -> git rebase --continue -> push`,
    resolutionTime: 'Resolved in 5 mins',
    impact: 'First pull request successfully merged!',
    tag: 'OPEN SOURCE',
  },
]

export function CultureMentorshipSection() {
  const [activeScenario, setActiveScenario] = useState(0)
  const [isResolving, setIsResolving] = useState(false)
  const [resolvedStatus, setResolvedStatus] = useState<Record<number, boolean>>({})

  const scenario = MENTOR_SCENARIOS[activeScenario]
  const isCurrentResolved = resolvedStatus[activeScenario]

  const handleSimulatePair = () => {
    setIsResolving(true)
    setTimeout(() => {
      setIsResolving(false)
      setResolvedStatus((prev) => ({ ...prev, [activeScenario]: true }))
    }, 1100)
  }

  return (
    <div className="w-full space-y-8">
      {/* 3 Culture Pillars */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Pillar 1 */}
        <div className="flex flex-col justify-between rounded-[28px] border-[3px] border-ink bg-pink p-6 shadow-hard card-hover">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-white shadow-[2px_2px_0_#000]">
                <Flame size={22} className="text-ink" />
              </div>
              <span className="pixel text-[9px] font-black text-ink">
                0% SPECTATOR
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-black uppercase text-ink">
              If You Show Up, You Ship.
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-inkSoft font-medium">
              There is no passive audience here. Every single attendee opens an editor, writes code,
              and commits to a deliverable. We value a rough working prototype over ten polished slides.
            </p>
          </div>

          <div className="mt-6 border-t border-ink/20 pt-3">
            <span className="font-mono text-xs font-bold text-ink">
              Rule #1: Hands on keyboards from minute one.
            </span>
          </div>
        </div>

        {/* Pillar 2 */}
        <div className="flex flex-col justify-between rounded-[28px] border-[3px] border-ink bg-lime p-6 shadow-hard card-hover">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-white shadow-[2px_2px_0_#000]">
                <HeartHandshake size={22} className="text-ink" />
              </div>
              <span className="pixel text-[9px] font-black text-ink">
                PEER FLOW
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-black uppercase text-ink">
              Stuck Last Week? Helping Today.
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-inkSoft font-medium">
              If you&apos;re stuck, someone who was stuck last week helps you through. No ego, no
              condescension. The fastest way to master a framework is having to debug it alongside a teammate.
            </p>
          </div>

          <div className="mt-6 border-t border-ink/20 pt-3">
            <span className="font-mono text-xs font-bold text-ink">
              Rule #2: The loop never leaves a builder behind.
            </span>
          </div>
        </div>

        {/* Pillar 3 */}
        <div className="flex flex-col justify-between rounded-[28px] border-[3px] border-ink bg-sky p-6 shadow-hard card-hover">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-white shadow-[2px_2px_0_#000]">
                <TrendingUp size={22} className="text-ink" />
              </div>
              <span className="pixel text-[9px] font-black text-ink">
                SHIPPED
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-black uppercase text-ink">
              Relentless Building, Visible Growth.
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-inkSoft font-medium">
              Honest peer critiques, automated test suites, and public demos. You don&apos;t just
              collect certificates; you collect GitHub streaks, production domains, and real engineering grit.
            </p>
          </div>

          <div className="mt-6 border-t border-ink/20 pt-3">
            <span className="font-mono text-xs font-bold text-ink">
              Rule #3: Code that actually runs in the wild.
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Peer Mentorship Simulator */}
      <div className="overflow-hidden rounded-[36px] border-[3px] border-ink bg-creamDeep p-6 shadow-hard md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-ink bg-peri text-cream shadow-[2px_2px_0_#000]">
              <Users2 size={16} />
            </div>
            <div>
              <span className="pixel text-[9px] text-peri font-bold">
                SIMULATION // CULTURE IN ACTION
              </span>
              <h4 className="font-display text-lg font-black uppercase text-ink">
                The Peer Debugging Chamber
              </h4>
            </div>
          </div>

          {/* Scenario Buttons */}
          <div className="flex flex-wrap gap-2">
            {MENTOR_SCENARIOS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveScenario(idx)}
                className={clsx(
                  'rounded-full border-2 border-ink px-3 py-1 font-mono text-[11px] font-bold transition shadow-[2px_2px_0_#000] active:scale-95',
                  activeScenario === idx
                    ? 'bg-ink text-cream'
                    : 'bg-white text-ink hover:bg-cream'
                )}
              >
                {s.tag}
              </button>
            ))}
          </div>
        </div>

        {/* Scenario Details & Interactive Resolve Action */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr] items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="day-chip text-xs">
                <Bug size={14} className="text-pink" />
                <span className="font-bold">{scenario.category}</span>
              </span>
              <span className="font-mono text-xs text-inkSoft font-semibold">
                Scenario #{activeScenario + 1}
              </span>
            </div>

            <h5 className="mt-3 font-display text-xl font-black uppercase text-ink">
              {scenario.title}
            </h5>

            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border-2 border-ink bg-pink/20 p-3.5 text-xs text-ink font-medium">
                <strong className="block font-bold text-ink">Problem:</strong>
                {scenario.juniorProblem}
              </div>

              <div className="rounded-2xl border-2 border-ink bg-lime/30 p-3.5 text-xs text-ink font-medium">
                <strong className="block font-bold text-ink">SDC Peer Action:</strong>
                {scenario.seniorFix}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSimulatePair}
                disabled={isResolving}
                className={clsx(
                  'flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 font-display text-xs font-black uppercase transition shadow-hard active:scale-95',
                  isCurrentResolved
                    ? 'bg-lime text-ink'
                    : 'bg-peri text-cream hover:bg-periDark'
                )}
              >
                {isResolving ? (
                  <>
                    <Sparkles size={14} className="animate-spin text-lime" />
                    <span>Pairing &amp; Debugging...</span>
                  </>
                ) : isCurrentResolved ? (
                  <>
                    <CheckCircle2 size={16} className="text-ink" />
                    <span>Solved &amp; Deployed!</span>
                  </>
                ) : (
                  <>
                    <GitPullRequest size={14} />
                    <span>Simulate Peer Pairing</span>
                  </>
                )}
              </button>

              {isCurrentResolved && (
                <span className="font-mono text-xs font-bold text-ink bg-lime px-3 py-1 rounded-full border border-ink">
                  ⚡ {scenario.resolutionTime} • {scenario.impact}
                </span>
              )}
            </div>
          </div>

          {/* Terminal Code Diff */}
          <div className="overflow-hidden rounded-[24px] border-2 border-ink bg-[#0B0A26] p-4 text-cream font-mono text-xs shadow-hard">
            <div className="flex items-center justify-between border-b border-white/20 pb-2.5 mb-3 text-[10px] text-cream/70">
              <span className="text-lime flex items-center gap-1.5 font-bold">
                <span className="h-2 w-2 rounded-full bg-lime inline-block" />
                sdc-pair-session.ts
              </span>
              <span className="text-pink">SDC CIT Live Share</span>
            </div>

            <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#D0CEFF] bg-black/40 p-3 rounded-xl border border-white/10">
              <code>{scenario.solutionCode}</code>
            </pre>

            <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-cream/80">
              <span className="text-lime font-bold">✓ Zero Gatekeeping</span>
              <span className="text-[#AEADFF]">If you show up, you ship.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
