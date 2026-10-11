"use client";
import { useState, useEffect } from 'react'
import clsx from 'clsx'
import { Rocket, Sparkles, ArrowRight } from 'lucide-react'
const sdcLogo = '/images/logo.png'
const flowRibbon = '/images/sdc-3d-flow-ribbon.png'
import { StudentDeveloperCellHero, AnimationState } from './StudentDeveloperCellHero'

export function PageIntroSplash() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)
  const [animState, setAnimState] = useState<AnimationState>('INTRO')

  // Auto-dismiss intro shortly after text forms (~4.8s)
  useEffect(() => {
    const autoDismissTimer = setTimeout(() => {
      setFading(true)
      const hideTimer = setTimeout(() => {
        setVisible(false)
      }, 650)
      return () => clearTimeout(hideTimer)
    }, 8500)

    return () => clearTimeout(autoDismissTimer)
  }, [])

  const handleSkip = () => {
    setFading(true)
    setTimeout(() => {
      setVisible(false)
    }, 400)
  }

  if (!visible) return null

  const isFormed = animState === 'TEXT_IDLE' || animState === 'TEXT_GATHER'

  return (
    <div
      className={clsx(
        'fixed inset-0 z-[9999] flex flex-col items-center justify-between select-none overflow-hidden transition-opacity duration-700',
        'bg-[#FAF9F6]', // Warm light porcelain canvas
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      )}
    >
      {/* 3D Flow Ribbon & Ambient Atmosphere */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Subtle engineering blueprint dot grid */}
        <div
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Ambient Light Blooms */}
        <div className="absolute top-1/4 -left-20 h-[500px] w-[500px] rounded-full bg-cyan/15 blur-[120px]" />
        <div className="absolute bottom-10 right-0 h-[450px] w-[450px] rounded-full bg-pink/15 blur-[100px]" />

        {/* Floating 3D Kinetic Glass Flow Ribbon */}
        <div
          className="absolute -right-12 top-1/3 -translate-y-1/2 w-[480px] lg:w-[620px] h-[400px] lg:h-[500px] opacity-60 select-none animate-float"
          style={{ animationDuration: '14s' }}
        >
          <img
            src={flowRibbon}
            alt=""
            className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(111,33,173,0.18)]"
          />
        </div>
      </div>

      {/* Top HUD Bar (Light Theme) */}
      <header className="relative z-20 w-full px-6 py-4 flex items-center justify-between border-b-2 border-ink/10 backdrop-blur-md bg-white/70 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-white shadow-hard">
            <img src={sdcLogo} alt="SDC" className="h-6 w-6 object-contain" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-black uppercase tracking-widest text-ink">
                SDC CIT // SYSTEM LAUNCH
              </span>
              <span className="h-2 w-2 rounded-full bg-lime border border-ink animate-pulse inline-block shadow-[0_0_8px_#CFFF5E]" />
            </div>
            <p className="font-mono text-[9px] text-inkSoft tracking-wider">
              COIMBATORE INSTITUTE OF TECHNOLOGY
            </p>
          </div>
        </div>

        {/* Skip Action */}
        <button
          type="button"
          onClick={handleSkip}
          className="group flex items-center gap-2 rounded-full border-2 border-ink bg-lime px-4 py-1.5 font-display text-[11px] font-black uppercase text-ink transition-transform hover:-translate-y-0.5 active:scale-95 shadow-hard"
        >
          <span>Skip Intro</span>
          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </header>

      {/* Expanded Cinematic Hero Animation Canvas Area */}
      <div className="relative z-10 w-full max-w-[1400px] px-3 sm:px-6 my-auto flex flex-col items-center justify-center">
        <div className="relative w-full h-[440px] sm:h-[520px] md:h-[560px] lg:h-[600px] max-h-[calc(100vh-170px)] rounded-3xl border-3 border-ink overflow-hidden shadow-[10px_10px_0_#0A091A] bg-white">
          <StudentDeveloperCellHero
            height="100%"
            theme="light"
            replayable={true}
            onStateChange={setAnimState}
          />

          {/* Floating Rocket Status Pill inside bottom of canvas */}
          {animState === 'ROCKET_LAUNCH' && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full border-2 border-ink bg-white/95 backdrop-blur-md px-4 py-1.5 shadow-hard animate-pulse">
              <Rocket size={13} className="text-[#0099FF] animate-bounce" />
              <span className="font-mono text-[10px] font-black text-ink tracking-widest uppercase">
                IGNITING THRUSTERS • LAUNCHING INTO 3D ORBIT
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Revealed Deck when Text is Assembled */}
      <footer
        className={clsx(
          'relative z-20 w-full px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-2 border-ink/10 backdrop-blur-md bg-white/80 transition-all duration-700',
          isFormed
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        )}
      >
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-lime px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-ink shadow-[2px_2px_0_#000]">
            <Sparkles size={11} />
            ★ 2025–26 BEST CLUB CIT
          </span>
          <span className="font-mono text-[11px] font-bold text-ink">
            From Restlessness To A System • Est. 2026
          </span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="group flex items-center gap-2.5 rounded-full border-2 border-ink bg-lime px-6 py-2.5 font-display text-xs md:text-sm font-black uppercase text-ink transition-transform hover:-translate-y-0.5 active:scale-95 shadow-hard"
        >
          <Rocket size={15} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          <span>Enter Website</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>
    </div>
  )
}

export default PageIntroSplash
