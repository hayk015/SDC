"use client";
import { useState, useEffect } from 'react'
import clsx from 'clsx'
import { Play, Pause, RotateCcw, CheckCircle2, MoreHorizontal, Code2, Rocket, Users, Terminal } from 'lucide-react'

const LOOP_NODES = [
  { id: 'learn', name: 'Learn', icon: Code2, color: 'bg-cyan text-ink', border: 'border-cyan' },
  { id: 'build', name: 'Build', icon: Rocket, color: 'bg-pink text-white', border: 'border-pink' },
  { id: 'review', name: 'Review', icon: Users, color: 'bg-lime text-ink', border: 'border-lime' },
  { id: 'showcase', name: 'Showcase', icon: Terminal, color: 'bg-peri text-white', border: 'border-peri' },
]

export function SdcBentoTelemetry() {
  // Speed Coding 9-minute timer state
  const [secondsLeft, setSecondsLeft] = useState(540) // 9 minutes = 540s
  const [timerRunning, setTimerRunning] = useState(false)
  const [activeNode, setActiveNode] = useState(1) // default: Build

  // Timer interval
  useEffect(() => {
    if (!timerRunning) return
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false)
          return 540
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [timerRunning])

  // Auto-cycle through the 4 loop nodes when idle
  useEffect(() => {
    const cycle = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % LOOP_NODES.length)
    }, 3200)
    return () => clearInterval(cycle)
  }, [])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  return (
    <div className="w-full space-y-3 select-none max-w-[480px] mx-auto lg:max-w-none">
      {/* 1. TOP CARD: SDC Loop Reactor Capsule Track */}
      <div className="rounded-2xl border-2 border-ink bg-white p-4 sm:p-5 shadow-hard card-hover transition-all">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan animate-pulse" />
            <h3 className="font-display text-sm sm:text-base font-black uppercase tracking-tight text-ink">
              SDC Loop Reactor
            </h3>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 font-bold">
              v2.4
            </span>
            <MoreHorizontal size={15} />
          </div>
        </div>

        {/* Capsule Racetrack Loop */}
        <div className="relative my-3 flex items-center justify-center py-2">
          {/* Animated SVG Track */}
          <div className="relative h-20 w-full max-w-[340px]">
            {/* The rounded racetrack border container */}
            <div className="absolute inset-0 rounded-full border-[3px] border-transparent [background:linear-gradient(white,white)_padding-box,linear-gradient(90deg,#00D2FF_0%,#6F21AD_50%,#BA10C0_100%)_border-box] shadow-[0_0_15px_rgba(0,210,255,0.12)]" />

            {/* Glowing Orbit Nodes along the track */}
            <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-6">
              {/* Left Node: Learn */}
              <button
                type="button"
                onClick={() => setActiveNode(0)}
                className={clsx(
                  'flex items-center gap-1 rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-black transition-all shadow-sm',
                  activeNode === 0 ? 'bg-cyan text-ink scale-105 ring-2 ring-cyan/60' : 'bg-white text-ink hover:bg-cyan/20'
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan inline-block" />
                <span>Learn</span>
              </button>

              {/* Center Top: Build */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <button
                  type="button"
                  onClick={() => setActiveNode(1)}
                  className={clsx(
                    'flex items-center gap-1 rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-black transition-all shadow-sm',
                    activeNode === 1 ? 'bg-pink text-white scale-105 ring-2 ring-pink/60' : 'bg-white text-ink hover:bg-pink/20'
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-pink inline-block" />
                  <span>Build</span>
                </button>
              </div>

              {/* Center Bottom: Showcase */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                <button
                  type="button"
                  onClick={() => setActiveNode(3)}
                  className={clsx(
                    'flex items-center gap-1 rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-black transition-all shadow-sm',
                    activeNode === 3 ? 'bg-peri text-white scale-105 ring-2 ring-peri/60' : 'bg-white text-ink hover:bg-peri/20'
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-peri inline-block" />
                  <span>Showcase</span>
                </button>
              </div>

              {/* Right Node: Review */}
              <button
                type="button"
                onClick={() => setActiveNode(2)}
                className={clsx(
                  'flex items-center gap-1 rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[11px] font-black transition-all shadow-sm',
                  activeNode === 2 ? 'bg-lime text-ink scale-105 ring-2 ring-lime/60' : 'bg-white text-ink hover:bg-lime/20'
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-lime inline-block" />
                <span>Review</span>
              </button>
            </div>
          </div>
        </div>

        {/* Telemetry Stats Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 font-mono text-[10px] text-slate-500 font-bold">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
            Telemetry STATs
          </span>
          <span>120+ Pull Reviews</span>
          <span className="text-pink font-extrabold">100% Shipped Code</span>
        </div>
      </div>

      {/* 2. BOTTOM DUAL BENTO CARDS */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* Card 2A: Speed Coding Fridays (09:00 Countdown Timer) */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-white p-3.5 sm:p-4 shadow-hard card-hover transition-all">
          <div>
            <div className="flex items-center justify-between">
              <span className="pixel text-[8px] font-bold text-ink">
                SPEED CODING
              </span>
              <span className="font-mono text-[9px] font-extrabold uppercase text-slate-400">
                FRIDAYS
              </span>
            </div>

            {/* Compact Digital Clock */}
            <div className="my-2 text-center">
              <span className="font-mono text-2xl sm:text-3xl font-black tracking-tight text-ink">
                {formattedTime}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
            <div className="inline-flex items-center gap-1 rounded-full border border-ink bg-slate-100 px-2 py-0.5 font-mono text-[9px] font-bold text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>24 Pairs</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setTimerRunning(!timerRunning)}
                className="flex h-6 w-6 items-center justify-center rounded border border-ink bg-lime text-ink shadow-[1px_1px_0_#000] active:scale-95 transition"
                title={timerRunning ? 'Pause timer' : 'Start 9-min sprint'}
              >
                {timerRunning ? <Pause size={10} /> : <Play size={10} className="ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false)
                  setSecondsLeft(540)
                }}
                className="flex h-6 w-6 items-center justify-center rounded border border-ink bg-slate-100 text-ink shadow-[1px_1px_0_#000] active:scale-95 transition"
                title="Reset timer"
              >
                <RotateCcw size={10} />
              </button>
            </div>
          </div>
        </div>

        {/* Card 2B: Git Commit Terminal */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-ink bg-[#0B0C10] p-3.5 sm:p-4 text-white shadow-hard card-hover transition-all">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 inline-block" />
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 inline-block" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
              </div>
              <span className="font-mono text-[8px] text-slate-400">git // terminal</span>
            </div>

            {/* Monospace Commit Snippet */}
            <div className="my-2 space-y-0.5 font-mono text-[11px]">
              <p className="text-slate-400">
                <span className="text-cyan">$</span> git commit -m &quot;<span className="text-lime">feat: ship v2</span>&quot;
              </p>
              <p className="text-[9px] text-slate-500">
                [main 4f8a19c] 4 files changed
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-2">
            <div className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-400">
              <CheckCircle2 size={11} className="text-emerald-400" />
              <span>100% Passing Tests</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
