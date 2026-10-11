"use client";
import { useState, useEffect } from 'react'
import {
  Sparkles,
  Trophy,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Code,
  GitBranch,
  Rocket,
  Mic,
  Copy,
  Check,
  Flame,
  ArrowRight,
  Zap,
} from 'lucide-react'

// ==========================================
// 1. INAUGURATION ANIMATION & EFFECT
// ==========================================
export function InaugurationEffect() {
  const [celebrated, setCelebrated] = useState(false)
  const [activeTab, setActiveTab] = useState<'felicitation' | 'keynote'>('felicitation')

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-[#120B24] p-5 text-cream shadow-hard-soft">
      {/* Decorative Golden Ambient Glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#FE98F4]/20 blur-2xl" />
      <div className="pointer-events-none absolute -left-12 -bottom-12 h-36 w-36 rounded-full bg-[#CFFF5E]/20 blur-2xl" />

      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-3 w-3 rounded-full bg-pink animate-pulse" />
          <span className="pixel text-[10px] text-pink tracking-wider">
            CIT AUDITORIUM // CEREMONIAL LAUNCH
          </span>
        </div>
        <button
          onClick={() => setCelebrated(!celebrated)}
          className={`flex items-center gap-1.5 rounded-full border border-ink px-3 py-1 font-mono text-xs font-black transition-all ${
            celebrated
              ? 'bg-lime text-ink shadow-[2px_2px_0px_#fff]'
              : 'bg-cream text-ink hover:bg-pink'
          }`}
        >
          <Sparkles size={12} className={celebrated ? 'animate-spin' : ''} />
          <span>{celebrated ? '🎉 Inaugurated!' : 'Ring Bell / Launch'}</span>
        </button>
      </div>

      {/* Dynamic Celebration Banner */}
      {celebrated && (
        <div className="my-3 flex items-center justify-between rounded-xl border border-lime bg-lime/10 px-3 py-2 text-xs text-lime animate-pulse-soft">
          <div className="flex items-center gap-2">
            <Trophy size={14} className="text-lime" />
            <span className="font-bold">Term 2026–27 Formally Commenced!</span>
          </div>
          <span className="pixel text-[9px]">CONFIRMED</span>
        </div>
      )}

      {/* Interactive Tabs */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setActiveTab('felicitation')}
          className={`flex-1 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-bold transition-all ${
            activeTab === 'felicitation'
              ? 'bg-pink text-ink shadow-[2px_2px_0px_#000]'
              : 'bg-white/5 text-[#AEADFF] hover:bg-white/10'
          }`}
        >
          Chief Guest &amp; Memento
        </button>
        <button
          onClick={() => setActiveTab('keynote')}
          className={`flex-1 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-bold transition-all ${
            activeTab === 'keynote'
              ? 'bg-pink text-ink shadow-[2px_2px_0px_#000]'
              : 'bg-white/5 text-[#AEADFF] hover:bg-white/10'
          }`}
        >
          Appointment Letters
        </button>
      </div>

      {/* Tab Content with Smooth Transitions */}
      <div className="mt-4 min-h-[110px] rounded-xl border border-white/10 bg-black/40 p-4">
        {activeTab === 'felicitation' ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-start justify-between">
              <div>
                <span className="pixel text-[9px] text-[#AEADFF]">HONORARY GUEST</span>
                <h4 className="font-display text-base font-black text-cream">
                  Kasi Viswanathan
                </h4>
                <p className="text-xs text-pink font-medium">CEO, Yoko Styles</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-pink/30 to-purple-800/40">
                <Trophy size={18} className="text-lime animate-bounce" />
              </div>
            </div>
            <p className="text-xs text-cream/80 leading-relaxed">
              Felicitation with commemorative memento alongside SDC Faculty Coordinator &amp; Chief Architects.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="pixel text-[9px] text-lime">OFFICIAL INDUCTION</span>
              <span className="rounded bg-lime/20 px-2 py-0.5 font-mono text-[10px] font-bold text-lime">
                100% Letters Handed
              </span>
            </div>
            <h4 className="font-display text-sm font-black text-cream">
              Official Distribution of Appointment Letters
            </h4>
            <p className="text-xs text-cream/80 leading-relaxed">
              New board members introduced through an exclusive video showcase highlighting club milestones and charter.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// ==========================================
// 2. SKILL ISSUES ANIMATION & EFFECT
// ==========================================
export function SkillIssuesEffect() {
  const [seconds, setSeconds] = useState(555) // 09:15 = 555 seconds
  const [isRunning, setIsRunning] = useState(false)
  const [isOvercome, setIsOvercome] = useState(false)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null
    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => (prev > 0 ? prev - 1 : 0))
      }, 1000)
    } else if (seconds === 0) {
      setIsRunning(false)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, seconds])

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60)
    const secs = totalSec % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-[#0F172A] p-5 text-cream shadow-hard-soft">
      {/* CRT Scanline overlay effect */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-40" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-3 w-3 rounded-full bg-lime animate-ping" />
          <span className="pixel text-[10px] text-lime">CIT HALL // TIMED ARENA</span>
        </div>
        <span className="rounded bg-sky/20 px-2 py-0.5 font-mono text-[10px] font-bold text-sky">
          ROUND 01 : RAPID FIRE
        </span>
      </div>

      {/* Retro 8-bit Timer Projector */}
      <div className="my-4 rounded-xl border-2 border-[#1E293B] bg-black/60 p-4 text-center">
        <span className="pixel text-[9px] uppercase tracking-widest text-[#94A3B8]">
          SCREEN COUNTDOWN (PHOTO REPLICA)
        </span>
        <div className="mt-1 font-mono text-4xl font-black tracking-widest text-lime text-shadow-glow">
          {formatTime(seconds)}
        </div>

        {/* Timer Controls */}
        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-1 rounded-md border border-lime/40 bg-lime/10 px-2.5 py-1 font-mono text-xs font-bold text-lime hover:bg-lime/20"
          >
            {isRunning ? <Pause size={12} /> : <Play size={12} />}
            <span>{isRunning ? 'Pause' : 'Start Timer'}</span>
          </button>
          <button
            onClick={() => {
              setIsRunning(false)
              setSeconds(555)
            }}
            className="flex items-center gap-1 rounded-md border border-white/20 bg-white/5 px-2 py-1 font-mono text-xs text-white/70 hover:bg-white/10"
            title="Reset to 09:15"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive Overcome Skill Issue Button */}
      <div className="mt-4">
        <button
          onClick={() => setIsOvercome(!isOvercome)}
          className={`w-full rounded-xl border-2 border-ink p-3 text-left transition-all ${
            isOvercome
              ? 'bg-lime text-ink shadow-[3px_3px_0px_#000]'
              : 'bg-[#1E293B] text-cream hover:border-pink'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isOvercome ? (
                <CheckCircle2 size={16} className="text-ink" />
              ) : (
                <AlertTriangle size={16} className="text-yellow-400 animate-bounce" />
              )}
              <span className="font-mono text-xs font-bold uppercase">
                {isOvercome ? 'Skill Issue Overcome!' : 'Skill Issue Detected?'}
              </span>
            </div>
            <span className="pixel text-[9px]">
              {isOvercome ? '+150 XP GAINED' : 'CLICK TO FIX'}
            </span>
          </div>
          <p className="mt-1 text-[11px] opacity-80">
            {isOvercome
              ? 'Output predicted, syntax debugged, algorithmic logic optimized!'
              : 'Teams cracking tricky outputs, code snippets, and aptitude rounds.'}
          </p>
        </button>
      </div>
    </div>
  )
}

// ==========================================
// 3. DSA DUSTED WORKSHOP ANIMATION & EFFECT
// ==========================================
export function DsaDustedEffect() {
  const [activePattern, setActivePattern] = useState(0)

  const patterns = [
    {
      name: 'Two Pointers',
      complexity: 'O(N) Time · O(1) Space',
      useCase: 'Sorted arrays, pairs, palindrome checks',
      visual: ['[L] ➔', '1', '4', '7', '9', '12', '16', '⬅ [R]'],
    },
    {
      name: 'Sliding Window',
      complexity: 'O(N) Time · O(K) Space',
      useCase: 'Subarrays, maximum sum, substring window',
      visual: ['[ Window Size K: 3 ]', '5', '8', '2', '9', '1', '7'],
    },
    {
      name: 'Dynamic Prog',
      complexity: 'O(N*W) Time · Memoized',
      useCase: '0/1 Knapsack, optimal substructure, DAGs',
      visual: ['dp[i] = max(dp[i-1], val + dp[i-w])'],
    },
  ]

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-[#140D2B] p-5 text-cream shadow-hard-soft">
      {/* Background decoration */}
      <div className="pointer-events-none absolute right-2 top-2 opacity-10">
        <Code size={110} />
      </div>

      {/* Header with 1000+ stat badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Flame size={16} className="text-lime animate-pulse" />
          <span className="pixel text-[10px] text-lime">LEETCODE MASTERY BLUEPRINT</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-lime bg-lime/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-lime">
          <Zap size={10} />
          <span>1,000+ Problems Solved</span>
        </div>
      </div>

      {/* Mentors spotlight */}
      <div className="my-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
          <span className="pixel text-[8px] text-pink">SPEAKER 01</span>
          <div className="font-display text-xs font-black text-cream">Kaviselvan S. J.</div>
          <div className="mt-0.5 inline-block rounded bg-pink/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-pink">
            Aqfer · SE Intern
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
          <span className="pixel text-[8px] text-lime">SPEAKER 02</span>
          <div className="font-display text-xs font-black text-cream">Dhinesh Raj A.</div>
          <div className="mt-0.5 inline-block rounded bg-lime/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-lime">
            Visa · SDE
          </div>
        </div>
      </div>

      {/* Interactive Algorithmic Pattern Visualizer */}
      <div className="mt-2 rounded-xl border border-white/15 bg-black/50 p-3.5">
        <div className="flex items-center justify-between">
          <span className="pixel text-[9px] text-[#AEADFF]">CORE PATTERN INSIGHTS</span>
          <div className="flex gap-1">
            {patterns.map((p, idx) => (
              <button
                key={p.name}
                onClick={() => setActivePattern(idx)}
                className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold transition-all ${
                  activePattern === idx
                    ? 'bg-lime text-ink'
                    : 'bg-white/10 text-white/60 hover:text-white'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-sm font-bold text-cream">
            {patterns[activePattern].name}
          </span>
          <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-pink">
            {patterns[activePattern].complexity}
          </span>
        </div>

        <div className="mt-2 font-mono text-xs text-lime/90 bg-[#0B091A] p-2 rounded-lg border border-white/10 flex flex-wrap gap-1.5 items-center justify-center">
          {patterns[activePattern].visual.map((v, i) => (
            <span
              key={i}
              className="px-1.5 py-0.5 rounded bg-white/10 text-[11px] animate-pulse-soft"
            >
              {v}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-cream/70">
          Target: {patterns[activePattern].useCase}
        </p>
      </div>
    </div>
  )
}

// ==========================================
// 4. DSA CHALLENGE ANIMATION & EFFECT
// ==========================================
export function DsaChallengeEffect() {
  const [isRunningTests, setIsRunningTests] = useState(false)
  const [testsPassed, setTestsPassed] = useState(false)

  const handleRunTests = () => {
    setIsRunningTests(true)
    setTestsPassed(false)
    setTimeout(() => {
      setIsRunningTests(false)
      setTestsPassed(true)
    }, 1200)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-[#0D1520] p-5 text-cream shadow-hard-soft">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Code size={14} className="text-[#38BDF8]" />
          <span className="pixel text-[10px] text-[#38BDF8]">
            SDC CODE JUDGE // CHALLENGE ARENA
          </span>
        </div>
        <span className="rounded bg-sky/20 px-2 py-0.5 font-mono text-[10px] font-bold text-sky">
          CONTINUATION SPRINT
        </span>
      </div>

      {/* Simulated Code snippet & test suite */}
      <div className="my-3 rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-white/50">
          <span>solution.cpp</span>
          <span className="text-lime">Optimized: O(N log N)</span>
        </div>
        <div className="mt-2 space-y-1 text-[11px] text-cream/80">
          <p><span className="text-pink">int</span> solveProblem(vector&lt;<span className="text-pink">int</span>&gt;&amp; nums) &#123;</p>
          <p className="pl-4 text-[#38BDF8]">// Binary Search &amp; Greedy Partition</p>
          <p className="pl-4">sort(nums.begin(), nums.end());</p>
          <p className="pl-4">return evaluateOptimalPartition(nums);</p>
          <p>&#125;</p>
        </div>
      </div>

      {/* Test Execution status */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          onClick={handleRunTests}
          disabled={isRunningTests}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-ink bg-lime px-3 py-2 font-mono text-xs font-bold text-ink shadow-[2px_2px_0px_#000] hover:bg-[#b8f53a] active:translate-y-0.5 disabled:opacity-50"
        >
          {isRunningTests ? (
            <RotateCcw size={14} className="animate-spin text-ink" />
          ) : (
            <Play size={14} className="text-ink fill-ink" />
          )}
          <span>{isRunningTests ? 'Compiling & Running...' : 'Execute Test Cases'}</span>
        </button>
      </div>

      {/* Results output */}
      <div className="mt-3 rounded-lg border border-white/10 bg-black/40 p-2.5 font-mono text-[11px]">
        {isRunningTests ? (
          <div className="flex items-center gap-2 text-yellow-300">
            <span className="h-2 w-2 rounded-full bg-yellow-400 animate-ping" />
            <span>Evaluating test suite against hidden test cases...</span>
          </div>
        ) : testsPassed ? (
          <div className="flex flex-col gap-1 text-lime">
            <div className="flex items-center gap-1.5 font-bold">
              <CheckCircle2 size={13} className="text-lime" />
              <span>All 3 Test Cases Passed! (100% Accepted)</span>
            </div>
            <div className="flex gap-2 text-[10px] text-white/70">
              <span>Time: 18ms</span>
              <span>•</span>
              <span>Memory: 14.2 MB (Top 94%)</span>
            </div>
          </div>
        ) : (
          <div className="text-white/50 text-[10px]">
            Click &apos;Execute Test Cases&apos; to benchmark algorithmic solution.
          </div>
        )}
      </div>
    </div>
  )
}

// ==========================================
// 5. HOW TO PITCH WITHOUT AN IDEA ANIMATION & EFFECT
// ==========================================
export function PitchEffect() {
  const [pitchStep, setPitchStep] = useState(0)

  const steps = [
    { title: '1. The Hook', desc: 'Grab immediate attention within the first 10 seconds without jargon.' },
    { title: '2. The Pain Point', desc: 'Identify the exact unmet struggle people face every day.' },
    { title: '3. Unique Angle', desc: 'Why your approach works even before you build the finished code.' },
    { title: '4. The Call to Action', desc: 'Clear ask for collaborators, mentors, or early testing users.' },
  ]

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-[#160B28] p-5 text-cream shadow-hard-soft">
      {/* Decorative Stage Spotlight */}
      <div className="pointer-events-none absolute -top-16 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-peri/40 blur-3xl" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Mic size={14} className="text-pink animate-pulse" />
          <span className="pixel text-[10px] text-pink">STAGE PRESENCE &amp; PITCHING</span>
        </div>
        <span className="rounded bg-pink/20 px-2 py-0.5 font-mono text-[10px] font-bold text-pink">
          CAMPUSX SRM
        </span>
      </div>

      {/* Audio Waveform Graphic */}
      <div className="my-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="pixel text-[9px] text-[#AEADFF]">VOICE CADENCE:</span>
        </div>
        <div className="flex items-end gap-1 h-6">
          {[40, 75, 55, 90, 60, 100, 70, 85, 45, 95, 65, 80].map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-gradient-to-t from-pink to-lime transition-all duration-300"
              style={{
                height: `${h}%`,
                animation: `pulse-soft 1.2s infinite ease-in-out ${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Praveen Thiyagarajan Quote / 4-Pillar Card */}
      <div className="rounded-xl border border-white/15 bg-white/5 p-3.5">
        <div className="flex items-center justify-between">
          <span className="pixel text-[8px] text-lime">KEY PITCHING FRAMEWORK</span>
          <button
            onClick={() => setPitchStep((prev) => (prev + 1) % steps.length)}
            className="flex items-center gap-1 font-mono text-[10px] text-pink hover:underline"
          >
            <span>Next Pillar</span>
            <ArrowRight size={10} />
          </button>
        </div>

        <div className="mt-2">
          <div className="font-display text-sm font-black text-cream">
            {steps[pitchStep].title}
          </div>
          <p className="mt-1 text-xs text-cream/80 leading-relaxed">
            {steps[pitchStep].desc}
          </p>
        </div>

        <div className="mt-3 flex gap-1">
          {steps.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                i === pitchStep ? 'bg-pink' : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Speaker highlight button */}
      <div className="mt-3 flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs">
        <div>
          <span className="font-bold text-cream">Praveen Thiyagarajan</span>
          <span className="text-white/60 ml-2">CampusX Community</span>
        </div>
        <span className="pixel text-[8px] text-lime">INVITED SPEAKER</span>
      </div>
    </div>
  )
}

// ==========================================
// 6. GIT & PRODUCTION DEPLOYMENT ANIMATION & EFFECT
// ==========================================
export function GitDeploymentEffect() {
  const [pipelineState, setPipelineState] = useState<'idle' | 'committing' | 'pushing' | 'deployed'>('idle')
  const [copied, setCopied] = useState(false)

  const handleDeploy = () => {
    setPipelineState('committing')
    setTimeout(() => {
      setPipelineState('pushing')
      setTimeout(() => {
        setPipelineState('deployed')
      }, 900)
    }, 800)
  }

  const handleCopyCheatSheet = () => {
    navigator.clipboard?.writeText(
      'git status\ngit add .\ngit commit -m "feat: ship to production"\ngit push origin main'
    )
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-[#0B1526] p-5 text-cream shadow-hard-soft">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <GitBranch size={14} className="text-lime" />
          <span className="pixel text-[10px] text-lime">
            GIT ➔ CLOUD DEPLOYMENT PIPELINE
          </span>
        </div>
        <span className="rounded bg-lime/20 px-2 py-0.5 font-mono text-[10px] font-bold text-lime">
          HAYAKREEV &amp; VIJAYAKANTH
        </span>
      </div>

      {/* Interactive Git Pipeline Diagram */}
      <div className="my-3 rounded-xl border border-white/10 bg-black/60 p-3">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/60 mb-2">
          <span>BRANCH: main</span>
          <span>TARGET: LIVE PROD</span>
        </div>

        <div className="flex items-center justify-between relative py-2">
          {/* Connecting Line */}
          <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-0.5 bg-white/20" />
          
          {/* Node 1: Local */}
          <div className="relative z-10 flex flex-col items-center">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full border border-ink text-xs font-bold ${
                pipelineState !== 'idle' ? 'bg-pink text-ink shadow-[2px_2px_0px_#000]' : 'bg-white/20 text-cream'
              }`}
            >
              1
            </span>
            <span className="mt-1 font-mono text-[9px] text-white/80">Local</span>
          </div>

          {/* Node 2: Commit */}
          <div className="relative z-10 flex flex-col items-center">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full border border-ink text-xs font-bold ${
                pipelineState === 'committing' || pipelineState === 'pushing' || pipelineState === 'deployed'
                  ? 'bg-sky text-ink shadow-[2px_2px_0px_#000]'
                  : 'bg-white/20 text-cream'
              }`}
            >
              2
            </span>
            <span className="mt-1 font-mono text-[9px] text-white/80">Commit</span>
          </div>

          {/* Node 3: GitHub Push */}
          <div className="relative z-10 flex flex-col items-center">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full border border-ink text-xs font-bold ${
                pipelineState === 'pushing' || pipelineState === 'deployed'
                  ? 'bg-peri text-cream shadow-[2px_2px_0px_#000]'
                  : 'bg-white/20 text-cream'
              }`}
            >
              3
            </span>
            <span className="mt-1 font-mono text-[9px] text-white/80">Push</span>
          </div>

          {/* Node 4: Live Prod */}
          <div className="relative z-10 flex flex-col items-center">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full border border-ink text-xs font-bold ${
                pipelineState === 'deployed'
                  ? 'bg-lime text-ink shadow-[2px_2px_0px_#fff] animate-bounce'
                  : 'bg-white/20 text-cream'
              }`}
            >
              🚀
            </span>
            <span className="mt-1 font-mono text-[9px] text-lime font-bold">Live</span>
          </div>
        </div>
      </div>

      {/* Interactive Controls & Copy */}
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={handleDeploy}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-lime px-3 py-2 font-mono text-xs font-bold text-ink shadow-[2px_2px_0px_#000] hover:bg-[#bcf838] active:translate-y-0.5"
        >
          <Rocket size={13} />
          <span>{pipelineState === 'deployed' ? 'Redeploy Commit 🚀' : 'Trigger Git Push'}</span>
        </button>

        <button
          onClick={handleCopyCheatSheet}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 font-mono text-xs text-cream hover:bg-white/20"
        >
          {copied ? <Check size={13} className="text-lime" /> : <Copy size={13} />}
          <span>{copied ? 'Cheat Sheet Copied!' : 'Copy Git Flow'}</span>
        </button>
      </div>

      {/* Pipeline Status */}
      <div className="mt-3 rounded-lg border border-white/10 bg-black/40 p-2 font-mono text-[10px] text-cream/70 flex items-center justify-between">
        <span>CI/CD Workflow Status:</span>
        <span
          className={`font-bold ${
            pipelineState === 'deployed'
              ? 'text-lime'
              : pipelineState === 'idle'
              ? 'text-white/50'
              : 'text-yellow-400'
          }`}
        >
          {pipelineState === 'idle' && 'READY FOR COMMITS'}
          {pipelineState === 'committing' && 'STAGE & COMMIT IN PROGRESS...'}
          {pipelineState === 'pushing' && 'PUSHING TO REMOTE REPO...'}
          {pipelineState === 'deployed' && '● DEPLOYED LIVE ON WEB'}
        </span>
      </div>
    </div>
  )
}
