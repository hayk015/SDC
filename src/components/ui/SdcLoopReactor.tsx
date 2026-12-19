"use client";
import { useState, useEffect, useRef } from 'react'
import clsx from 'clsx'
import {
  Code2,
  Rocket,
  Users,
  Terminal,
  Trophy,
  Cpu,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Activity,
  CheckCircle2
} from 'lucide-react'
const sdcLogo = '/images/logo.png'
import ElectricBorder from './ElectricBorder'

export interface StageInfo {
  id: string
  num: string
  label: string
  title: string
  desc: string
  color: string
  accentColor: string
  borderColor: string
  glowColor: string
  icon: typeof Code2
  stat: string
  metric: string
}

const STAGES: StageInfo[] = [
  {
    id: 'learn',
    num: '01',
    label: 'LEARN',
    title: 'Learn Something Focused',
    desc: 'Targeted, zero-fluff technology fundamentals. Target the exact concepts needed to build.',
    color: 'bg-cyan text-ink',
    accentColor: '#00D2FF',
    borderColor: 'border-cyan',
    glowColor: 'rgba(0, 210, 255, 0.45)',
    icon: Code2,
    stat: 'FOCUSED SPRINT',
    metric: '40+ Sprints',
  },
  {
    id: 'build',
    num: '02',
    label: 'BUILD',
    title: 'Build Immediately',
    desc: 'Hands on keyboards from minute one. Every single sprint ends with a functioning, deployable codebase.',
    color: 'bg-pink text-white',
    accentColor: '#BA10C0',
    borderColor: 'border-pink',
    glowColor: 'rgba(186, 16, 192, 0.45)',
    icon: Rocket,
    stat: '100% SHIPPED',
    metric: '15+ Shipped Repos',
  },
  {
    id: 'review',
    num: '03',
    label: 'REVIEW',
    title: 'Review With Peers',
    desc: 'Honest pull request reviews, benchmark tests, and peer architectural critiques without gatekeeping.',
    color: 'bg-lime text-ink',
    accentColor: '#18A0E0',
    borderColor: 'border-lime',
    glowColor: 'rgba(207, 255, 94, 0.45)',
    icon: Users,
    stat: 'PEER CRITIQUE',
    metric: '120+ PR Reviews',
  },
  {
    id: 'showcase',
    num: '04',
    label: 'SHOWCASE',
    title: 'Showcase Publicly',
    desc: 'Live URLs, documentation, demo showcases, and visible proof of work before your first job interview.',
    color: 'bg-peri text-white',
    accentColor: '#9B51E0',
    borderColor: 'border-peri',
    glowColor: 'rgba(155, 81, 224, 0.45)',
    icon: Terminal,
    stat: 'PUBLIC DEMO',
    metric: '100% Live URLs',
  },
]

export function SdcLoopReactor() {
  const [activeTab, setActiveTab] = useState<'loop' | 'trophy' | 'terminal'>('loop')
  const [activeStage, setActiveStage] = useState(1) // default: Build
  const [isPlaying, setIsPlaying] = useState(true)
  const [cycleSpeed, setCycleSpeed] = useState<1 | 1.5 | 2>(1)
  const [stageProgress, setStageProgress] = useState(0)

  // Energy beam animation offset for racetrack
  const [beamOffset, setBeamOffset] = useState(0)
  const animFrameRef = useRef<number | null>(null)

  // Track progress timer
  useEffect(() => {
    if (!isPlaying || activeTab !== 'loop') return

    const stepMs = 50
    const totalDuration = 3200 / cycleSpeed
    const increment = (stepMs / totalDuration) * 100

    const timer = setInterval(() => {
      setStageProgress((prev) => {
        if (prev >= 100) {
          setActiveStage((s) => (s + 1) % STAGES.length)
          return 0
        }
        return prev + increment
      })
    }, stepMs)

    return () => clearInterval(timer)
  }, [isPlaying, activeTab, cycleSpeed])

  // Continuous traveling beam animation loop along the racetrack
  useEffect(() => {
    let lastTime = performance.now()
    const animate = (time: number) => {
      const delta = time - lastTime
      lastTime = time
      setBeamOffset((prev) => (prev + delta * 0.14 * cycleSpeed) % 1000)
      animFrameRef.current = requestAnimationFrame(animate)
    }
    animFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [cycleSpeed])

  const currentStage = STAGES[activeStage]

  const handleNext = () => {
    setActiveStage((prev) => (prev + 1) % STAGES.length)
    setStageProgress(0)
  }

  const handlePrev = () => {
    setActiveStage((prev) => (prev - 1 + STAGES.length) % STAGES.length)
    setStageProgress(0)
  }

  return (
    <div className="w-full select-none">
      {/* V2 Frosted Glass Card Chassis */}
      <div className="relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-[28px] border-2 border-ink bg-white/90 p-5 sm:p-6 text-ink shadow-hard backdrop-blur-xl transition-all">
        {/* Specular glass reflection bar across top */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/80 via-white/20 to-transparent" />

        {/* Ambient iridescent glowing caustics inside glass */}
        <div
          className="pointer-events-none absolute -top-12 -left-12 h-64 w-64 rounded-full blur-3xl opacity-20 transition-colors duration-700 transform-gpu translate-z-0 will-change-transform"
          style={{ backgroundColor: currentStage.accentColor }}
        />
        <div className="pointer-events-none absolute top-1/2 -right-12 h-64 w-64 rounded-full bg-[#BA10C0]/15 blur-3xl opacity-25 transform-gpu translate-z-0 will-change-transform" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 h-56 w-56 rounded-full bg-[#00D2FF]/15 blur-3xl opacity-20 transform-gpu translate-z-0 will-change-transform" />

        {/* 1. TOP CONTROL BAR */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-ink bg-white p-1 shadow-[2px_2px_0_#000]">
              <img src={sdcLogo} alt="SDC" className="h-full w-full object-contain" />
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="pixel text-[9px] sm:text-[10px] text-ink font-black tracking-wider">
                  SDC CIT // CORE REACTOR
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-1.5 py-0.2 font-mono text-[8px] font-bold text-slate-600">
                  v2.5
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500 font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                <span>DYNAMIC TELEMETRY CORE</span>
              </div>
            </div>
          </div>

          {/* Frosted Glass Mode Switch Tabs */}
          <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab('loop')}
              className={clsx(
                'flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase transition-all duration-200',
                activeTab === 'loop'
                  ? 'bg-lime text-ink shadow-[1px_1px_0_#000] font-black'
                  : 'text-slate-600 hover:text-ink'
              )}
            >
              <Cpu size={12} />
              <span>Reactor</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('trophy')}
              className={clsx(
                'flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase transition-all duration-200',
                activeTab === 'trophy'
                  ? 'bg-pink text-white shadow-[1px_1px_0_#000] font-black'
                  : 'text-slate-600 hover:text-ink'
              )}
            >
              <Trophy size={12} />
              <span>Trophy</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('terminal')}
              className={clsx(
                'flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase transition-all duration-200',
                activeTab === 'terminal'
                  ? 'bg-cyan text-ink shadow-[1px_1px_0_#000] font-black'
                  : 'text-slate-600 hover:text-ink'
              )}
            >
              <Terminal size={12} />
              <span>Console</span>
            </button>
          </div>
        </div>

        {/* 2. MODE 1: BUILD LOOP REACTOR (v2 Frosted Glass Racetrack Loop) */}
        {activeTab === 'loop' && (
          <div className="relative z-10 my-3 flex-1">
            {/* The v2 Frosted Glass Racetrack Capsule */}
            <div className="rounded-2xl border-2 border-ink/80 bg-white/70 p-4 shadow-sm backdrop-blur-md">
              <div className="relative my-2 flex items-center justify-center py-2">
                {/* SVG Racetrack with Animated Energy Beam */}
                <div className="relative h-24 sm:h-28 w-full max-w-[400px]">
                  {/* SVG Racetrack with Gradient and Beam */}
                  <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 400 110">
                    <defs>
                      <linearGradient id="racetrackBorderGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#18A0E0" />
                        <stop offset="50%" stopColor="#583DF6" />
                        <stop offset="100%" stopColor="#D808C8" />
                      </linearGradient>
                      <linearGradient id="racetrackBeamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#18A0E0" stopOpacity="0" />
                        <stop offset="70%" stopColor="#D808C8" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#583DF6" stopOpacity="1" />
                      </linearGradient>
                      <filter id="racetrackGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Outer Frosted Glass Racetrack Capsule Path (radius 50px at ends) */}
                    <rect
                      x="8"
                      y="8"
                      width="384"
                      height="94"
                      rx="47"
                      ry="47"
                      fill="rgba(248, 249, 251, 0.75)"
                      stroke="url(#racetrackBorderGradient)"
                      strokeWidth="3.5"
                      className="shadow-sm"
                    />

                    {/* Animated Traveling Light Pulse Beam along the Racetrack */}
                    <rect
                      x="8"
                      y="8"
                      width="384"
                      height="94"
                      rx="47"
                      ry="47"
                      fill="none"
                      stroke="url(#racetrackBeamGradient)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray="90 850"
                      strokeDashoffset={-beamOffset}
                      filter="url(#racetrackGlow)"
                    />
                  </svg>

                  {/* Central Frosted Glass Core Hub */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div
                      className={clsx(
                        'flex h-16 w-16 sm:h-18 sm:w-18 flex-col items-center justify-center rounded-full border-2 border-ink p-1 text-center shadow-md backdrop-blur-md transition-all duration-300',
                        currentStage.color
                      )}
                      style={{
                        boxShadow: `0 0 16px ${currentStage.glowColor}`,
                      }}
                    >
                      <span className="pixel text-[5.5px] font-black uppercase tracking-wider opacity-85">
                        SDC LOOP
                      </span>
                      <currentStage.icon size={15} className="my-0.5 animate-bounce-gentle" />
                      <span className="pixel text-[6.5px] font-black uppercase tracking-tight">
                        {currentStage.num} {currentStage.label}
                      </span>
                    </div>
                  </div>

                  {/* 4 Interactive Glass Node Pills Spaced along the Racetrack */}
                  {/* Left Node: 01 LEARN */}
                  <div className="absolute top-1/2 left-3 -translate-y-1/2 z-20">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStage(0)
                        setStageProgress(0)
                        setIsPlaying(false)
                      }}
                      className={clsx(
                        'flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-black transition-all shadow-sm',
                        activeStage === 0
                          ? 'bg-cyan text-ink scale-110 ring-3 ring-cyan/60 shadow-md'
                          : 'bg-white/90 text-ink hover:bg-cyan/20'
                      )}
                    >
                      <span className="h-2 w-2 rounded-full bg-cyan inline-block" />
                      <span>Learn</span>
                    </button>
                  </div>

                  {/* Center Top Node: 02 BUILD */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 z-20">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStage(1)
                        setStageProgress(0)
                        setIsPlaying(false)
                      }}
                      className={clsx(
                        'flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-black transition-all shadow-sm',
                        activeStage === 1
                          ? 'bg-pink text-white scale-110 ring-3 ring-pink/60 shadow-md'
                          : 'bg-white/90 text-ink hover:bg-pink/20'
                      )}
                    >
                      <span className="h-2 w-2 rounded-full bg-pink inline-block" />
                      <span>Build</span>
                    </button>
                  </div>

                  {/* Right Node: 03 REVIEW */}
                  <div className="absolute top-1/2 right-3 -translate-y-1/2 z-20">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStage(2)
                        setStageProgress(0)
                        setIsPlaying(false)
                      }}
                      className={clsx(
                        'flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-black transition-all shadow-sm',
                        activeStage === 2
                          ? 'bg-lime text-ink scale-110 ring-3 ring-lime/60 shadow-md'
                          : 'bg-white/90 text-ink hover:bg-lime/20'
                      )}
                    >
                      <span className="h-2 w-2 rounded-full bg-lime inline-block" />
                      <span>Review</span>
                    </button>
                  </div>

                  {/* Center Bottom Node: 04 SHOWCASE */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 z-20">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveStage(3)
                        setStageProgress(0)
                        setIsPlaying(false)
                      }}
                      className={clsx(
                        'flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-black transition-all shadow-sm',
                        activeStage === 3
                          ? 'bg-peri text-white scale-110 ring-3 ring-peri/60 shadow-md'
                          : 'bg-white/90 text-ink hover:bg-peri/20'
                      )}
                    >
                      <span className="h-2 w-2 rounded-full bg-peri inline-block" />
                      <span>Showcase</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Diagnostics Panel with Authentic Copy & Interactive Controls */}
            <div className="mt-3.5 rounded-2xl border-2 border-ink bg-slate-50/80 p-4 shadow-sm backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full animate-ping inline-block"
                    style={{ backgroundColor: currentStage.accentColor }}
                  />
                  <span className="pixel text-[9px] font-bold text-ink">
                    PHASE {currentStage.num} / 04 : {currentStage.label}
                  </span>
                </div>

                <span
                  className="rounded-full border border-ink px-2.5 py-0.5 font-mono text-[9px] font-black shadow-xs"
                  style={{
                    backgroundColor: currentStage.accentColor,
                    color: currentStage.id === 'learn' || currentStage.id === 'review' ? '#09090B' : '#FFFFFF',
                  }}
                >
                  {currentStage.stat}
                </span>
              </div>

              {/* Stage Headline & Icon */}
              <div className="mt-2.5 flex items-center gap-2.5">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ink shadow-[2px_2px_0_#000]"
                  style={{
                    backgroundColor: currentStage.accentColor,
                    color: currentStage.id === 'learn' || currentStage.id === 'review' ? '#09090B' : '#FFFFFF',
                  }}
                >
                  <currentStage.icon size={18} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="font-display text-sm sm:text-base font-black uppercase text-ink leading-tight">
                    {currentStage.title}
                  </h3>
                  <p className="font-mono text-[9px] font-bold text-slate-500">
                    ● {currentStage.metric}
                  </p>
                </div>
              </div>

              {/* Authentic Message Copy */}
              <div className="mt-2.5">
                <ElectricBorder
                  color={currentStage.accentColor}
                  speed={1}
                  chaos={0.12}
                  thickness={2}
                  borderRadius={12}
                  className="w-full"
                >
                  <div className="bg-slate-50/90 rounded-[inherit] px-3 py-2.5">
                    <p className="text-xs sm:text-[13px] leading-relaxed text-inkSoft font-medium">
                      {currentStage.desc}
                    </p>
                  </div>
                </ElectricBorder>
              </div>

              {/* Progress Bar */}
              <div className="mt-3 pt-2.5 border-t border-slate-200">
                <div className="flex items-center justify-between font-mono text-[9px] text-slate-600 font-bold mb-1">
                  <span className="flex items-center gap-1">
                    <Activity size={11} className="text-cyan animate-pulse" />
                    <span>Phase Telemetry</span>
                  </span>
                  <span className="text-ink font-black">{Math.round(stageProgress)}% Complete</span>
                </div>

                {/* Progress bar line */}
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 p-0.5 border border-slate-300">
                  <div
                    className="h-full rounded-full transition-all duration-75"
                    style={{
                      width: `${stageProgress}%`,
                      background: `linear-gradient(90deg, #00D2FF 0%, ${currentStage.accentColor} 100%)`,
                    }}
                  />
                </div>

                {/* Interactive Controls */}
                <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-ink shadow-[1px_1px_0_#000] hover:bg-slate-100 transition active:scale-95"
                  >
                    {isPlaying ? (
                      <>
                        <Pause size={10} className="text-pink" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play size={10} className="text-limeDark" />
                        <span>Auto-cycle</span>
                      </>
                    )}
                  </button>

                  {/* Cycle speed toggles */}
                  <div className="flex items-center gap-1 font-mono text-[9px]">
                    <span className="text-slate-400">Speed:</span>
                    {([1, 1.5, 2] as const).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setCycleSpeed(spd)}
                        className={clsx(
                          'rounded px-1.5 py-0.5 font-bold transition border',
                          cycleSpeed === spd
                            ? 'bg-lime text-ink border-ink shadow-xs'
                            : 'bg-white text-slate-500 border-slate-200 hover:text-ink'
                        )}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>

                  {/* Step arrows */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="flex h-6 w-6 items-center justify-center rounded border border-ink bg-white text-ink shadow-[1px_1px_0_#000] hover:bg-slate-100 transition active:scale-95"
                      title="Previous stage"
                    >
                      <ChevronLeft size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex h-6 w-6 items-center justify-center rounded border border-ink bg-white text-ink shadow-[1px_1px_0_#000] hover:bg-slate-100 transition active:scale-95"
                      title="Next stage"
                    >
                      <ChevronRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. MODE 2: CIT TROPHY VAULT */}
        {activeTab === 'trophy' && (
          <div className="relative z-10 my-4 flex flex-1 flex-col items-center justify-center text-center py-4">
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-ink bg-lime text-ink shadow-[4px_4px_0_#000] animate-bounce-gentle">
              <Trophy size={42} className="text-ink" />
              <Sparkles size={18} className="absolute -top-1 -right-1 text-ink animate-pulse" />
              <Zap size={14} className="absolute -bottom-1 -left-1 text-pink animate-float" />
            </div>

            <span className="pixel mt-4 text-[9px] text-ink font-bold">
              CIT COIMBATORE • 2025–2026
            </span>
            <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-black uppercase text-ink tracking-tight">
              Best Performing Club
            </h3>
            <p className="mt-2 max-w-md text-xs sm:text-sm text-inkSoft leading-relaxed font-medium">
              Awarded under Technical and Management Excellence. Over 200+ members, 15+ shipped open source projects, and weekly speed-coding sprints.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-ink bg-pink px-3 py-1 text-[10px] font-black text-white shadow-xs">
                #1 CAMPUS TECH CELL
              </span>
              <span className="rounded-full border border-ink bg-cyan px-3 py-1 text-[10px] font-black text-ink shadow-xs">
                CIT RECOGNIZED
              </span>
              <span className="rounded-full border border-ink bg-lime px-3 py-1 text-[10px] font-black text-ink shadow-xs">
                2025–26 BEST CLUB
              </span>
            </div>
          </div>
        )}

        {/* 4. MODE 3: LIVE TERMINAL SIMULATOR */}
        {activeTab === 'terminal' && (
          <div className="relative z-10 my-3 flex-1 rounded-2xl border-2 border-ink bg-[#0B0C10] p-4 font-mono text-xs text-white shadow-hard">
            <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-2.5 text-[10px]">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500 inline-block" />
                  <span className="h-2 w-2 rounded-full bg-amber-400 inline-block" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block" />
                </div>
                <span className="font-bold text-slate-300">sdc-kernel-cit // main</span>
              </div>
              <span className="text-lime flex items-center gap-1 font-bold">
                <CheckCircle2 size={11} className="text-lime" />
                200 OK
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-slate-200">
              <p className="text-cyan">
                $ <span className="text-white">sdc --version</span>
              </p>
              <p className="text-emerald-400 text-[11px]">
                &gt; Student Developers Cell CIT v2.6.0-stable
              </p>
              <p className="text-cyan mt-1.5">
                $ <span className="text-white">sdc build --stage</span>
              </p>
              <p className="text-slate-300 text-[11px]">&gt; [OK] Stage 1: Learn Fundamentals (40+ workshops)</p>
              <p className="text-slate-300 text-[11px]">&gt; [OK] Stage 2: Ship Working Deliverables (Weekly)</p>
              <p className="text-slate-300 text-[11px]">&gt; [OK] Stage 3: Peer Code Review &amp; Lint Audits</p>
              <p className="text-slate-300 text-[11px]">&gt; [OK] Stage 4: Production Deployment at CIT</p>
              <p className="text-cyan mt-1.5">
                $ <span className="text-white">sdc match --speed-coding</span>
              </p>
              <p className="text-pinkLight font-bold text-[11px]">
                &gt; Pairing queue active: 9-minute timer engaged [A / B] ✓
              </p>
              <p className="text-lime text-[11px]">
                &gt; Status: All tests passing (100% shipped code)
              </p>
            </div>
          </div>
        )}

        {/* 5. BOTTOM TELEMETRY STRIP */}
        <div className="relative z-10 mt-2.5 pt-2.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[9px] text-slate-500 font-mono shrink-0">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan inline-block animate-pulse" />
            <span>DYNAMIC SDC LOOP REACTOR // CIT SDC</span>
          </span>
          <span className="pixel text-ink font-bold text-[8px]">
            ACTIVE SDC CORE // CIT 2026-27
          </span>
        </div>
      </div>
    </div>
  )
}
