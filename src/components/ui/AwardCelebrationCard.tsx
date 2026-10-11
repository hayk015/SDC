"use client";
import { useState } from 'react'
import { Trophy, Code2, Users, GitPullRequest, Sparkles, Heart } from 'lucide-react'
const sdcLogo = '/images/logo.png'
import { PixelHeart, PixelSpark } from './PixelArt'

export function AwardCelebrationCard() {
  const [celebrationCount, setCelebrationCount] = useState(128)
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number }[]>([])

  const triggerCelebration = () => {
    setCelebrationCount((c) => c + 1)
    const newSpark = {
      id: Date.now(),
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
    }
    setSparks((prev) => [...prev.slice(-8), newSpark])
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== newSpark.id))
    }, 1500)
  }

  return (
    <div className="relative overflow-hidden rounded-[40px] border-[4px] border-ink bg-peri p-8 text-cream shadow-hard md:p-12">
      {/* Decorative Pixel Elements in background */}
      <PixelSpark cell="5px" color="#CFFF5E" className="absolute top-6 right-8 animate-pulse-soft opacity-70 pointer-events-none" />
      <PixelSpark cell="4px" color="#FF98F4" className="absolute bottom-10 left-8 animate-float opacity-70 pointer-events-none" />
      <div className="absolute right-12 bottom-6 opacity-30 pointer-events-none">
        <PixelHeart cell="6px" on="#CFFF5E" off="#1714B0" />
      </div>

      {/* Floating Sparkles when celebration clicked */}
      {sparks.map((spark) => (
        <div
          key={spark.id}
          className="absolute z-30 pointer-events-none animate-bounce-gentle text-2xl font-bold"
          style={{ left: `${spark.x}%`, top: `${spark.y}%` }}
        >
          ✨🎉🏆
        </div>
      ))}

      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.3fr_1fr] items-center">
        <div>
          {/* Top Badge Row */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-xs font-black uppercase text-ink shadow-[2px_2px_0_#000]">
              <Trophy size={14} className="text-ink" />
              <span>OFFICIAL CIT RECOGNITION 2025–26</span>
            </span>

            <span className="rounded-full border-2 border-ink bg-pink px-3.5 py-1.5 font-mono text-xs font-black uppercase text-ink shadow-[2px_2px_0_#000]">
              COLLECTIVE WIN
            </span>
          </div>

          <h3 className="mt-5 font-display text-3xl font-black uppercase tracking-tight text-cream sm:text-4xl md:text-5xl leading-[0.95]">
            Best Performing Club<span className="text-lime">.</span>
          </h3>

          <p className="mt-4 font-mono text-sm uppercase tracking-wider text-[#AEADFF] font-bold">
            Under Technical and Management Knowledge
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#E9E8FF] md:text-lg">
            In 2025–26, SDC was recognized as the <strong>Best Performing Club under Technical and Management Knowledge</strong> — a collective win built by every member who wrote a line of code, organized a session, or mentored a junior through their first pull request.
          </p>

          {/* Interactive Celebration CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={triggerCelebration}
              className="flex items-center gap-2.5 rounded-full border-2 border-ink bg-lime px-6 py-3 font-display text-sm font-black uppercase text-ink shadow-hard transition-transform hover:-translate-y-1 active:translate-y-0 active:scale-95"
            >
              <Sparkles size={16} />
              <span>Celebrate This Win!</span>
              <span className="rounded-full bg-ink px-2 py-0.5 text-xs text-lime font-mono">
                {celebrationCount}
              </span>
            </button>

            <span className="pixel text-[9px] text-[#AEADFF]">
              CLICK TO SEND CHEERS TO CIT BUILDERS
            </span>
          </div>
        </div>

        {/* The 3 Contributor Pillars */}
        <div className="space-y-3.5">
          <div className="flex items-start gap-3.5 rounded-[24px] border-2 border-ink bg-ink/75 p-4 shadow-[4px_4px_0_#000] backdrop-blur transition-transform hover:-translate-x-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink bg-lime text-ink shadow-[2px_2px_0_#000]">
              <Code2 size={20} />
            </div>
            <div>
              <h5 className="font-display text-sm font-black uppercase text-lime">
                Wrote A Line Of Code
              </h5>
              <p className="text-xs text-[#DCDAFF] mt-0.5">
                Every member who pushed a feature, tested an API, or wrote documentation contributed to our production output.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-[24px] border-2 border-ink bg-ink/75 p-4 shadow-[4px_4px_0_#000] backdrop-blur transition-transform hover:-translate-x-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink bg-pink text-ink shadow-[2px_2px_0_#000]">
              <Users size={20} />
            </div>
            <div>
              <h5 className="font-display text-sm font-black uppercase text-pink">
                Organized A Session
              </h5>
              <p className="text-xs text-[#DCDAFF] mt-0.5">
                Weekly speed coding sprints, hackathon rooms, and open lab nights powered by passionate student coordinators.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-[24px] border-2 border-ink bg-ink/75 p-4 shadow-[4px_4px_0_#000] backdrop-blur transition-transform hover:-translate-x-1">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink bg-sky text-ink shadow-[2px_2px_0_#000]">
              <GitPullRequest size={20} />
            </div>
            <div>
              <h5 className="font-display text-sm font-black uppercase text-sky">
                Mentored A Junior
              </h5>
              <p className="text-xs text-[#DCDAFF] mt-0.5">
                Helping juniors navigate their very first Git commits and merging their inaugural pull requests without fear.
              </p>
            </div>
          </div>

          <div className="rounded-[20px] border-2 border-white/20 bg-white/10 p-3 flex items-center justify-between text-xs font-mono text-cream">
            <div className="flex items-center gap-2">
              <img src={sdcLogo} alt="SDC" className="h-5 w-5 object-contain" />
              <span>COIMBATORE INSTITUTE OF TECHNOLOGY</span>
            </div>
            <Heart size={14} className="text-pink animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  )
}
