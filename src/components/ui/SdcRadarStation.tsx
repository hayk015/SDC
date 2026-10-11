"use client";
import { useState, useEffect } from 'react'
import clsx from 'clsx'
import { PixelSpark } from './PixelArt'
import { Radio, Compass, Wifi, Zap, Activity } from 'lucide-react'
const sdcLogo = '/images/logo.png'

const RADAR_BLIPS = [
  {
    name: 'AI Systems',
    tag: 'Agents & Neural Pipelines',
    desc: 'Autonomous code agents & local LLMs.',
    x: 28,
    y: 30,
    color: 'bg-pink',
    badge: 'AI STREAM',
  },
  {
    name: 'Full-Stack Web',
    tag: 'React 18 & Node.js',
    desc: 'Reactive apps & microservices.',
    x: 74,
    y: 35,
    color: 'bg-lime',
    badge: 'WEB TECH',
  },
  {
    name: 'Open Innovation',
    tag: 'Developer CLIs & Tools',
    desc: 'Open-source packages & toolchains.',
    x: 68,
    y: 74,
    color: 'bg-sky',
    badge: 'INNOVATION',
  },
  {
    name: 'Speed Coding',
    tag: '9-Min Pair Sprints',
    desc: 'Relentless loop: Learn, Build, Ship.',
    x: 34,
    y: 68,
    color: 'bg-lime',
    badge: 'THE SPRINT',
  },
]

interface SdcRadarStationProps {
  packetBytes?: number
  isTransmitting?: boolean
}

export function SdcRadarStation({ packetBytes = 0, isTransmitting = false }: SdcRadarStationProps) {
  const [selectedBlip, setSelectedBlip] = useState(0)
  const [manualPings, setManualPings] = useState<number[]>([])

  const triggerPing = () => {
    const id = Date.now()
    setManualPings((prev) => [...prev, id])
    setTimeout(() => {
      setManualPings((prev) => prev.filter((p) => p !== id))
    }, 2000)
  }

  // Auto-cycle through club streams every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setSelectedBlip((prev) => (prev + 1) % RADAR_BLIPS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const currentBlip = RADAR_BLIPS[selectedBlip]

  return (
    <div className="relative flex w-full flex-col justify-between rounded-[32px] border-[3px] border-ink bg-white/90 p-5 sm:p-6 text-ink shadow-hard backdrop-blur-xl transition-all select-none overflow-hidden">
      {/* Specular glass reflection bar across top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/80 via-white/20 to-transparent" />

      {/* Ambient iridescent glowing caustics inside glass */}
      <div className="pointer-events-none absolute -top-10 -left-10 h-56 w-56 rounded-full bg-[#00D2FF]/20 blur-3xl opacity-60" />
      <div className="pointer-events-none absolute top-1/2 -right-10 h-56 w-56 rounded-full bg-[#BA10C0]/15 blur-3xl opacity-50" />
      <div className="pointer-events-none absolute -bottom-10 left-1/3 h-48 w-48 rounded-full bg-[#CFFF5E]/20 blur-3xl opacity-50" />

      {/* Subtle CRT Scanline */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-5">
        <div className="animate-scanline h-20 w-full bg-gradient-to-b from-transparent via-[#00D2FF] to-transparent" />
      </div>

      {/* Header bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-200/80 pb-3">
        <div className="flex items-center gap-2">
          <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-ink bg-white p-1 shadow-[2px_2px_0_#000]">
            <img src={sdcLogo} alt="SDC" className="h-full w-full object-contain" />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="pixel text-[9px] text-ink font-black tracking-wider">
                SDC RADAR // TRANSCEIVER v4.2
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-1.5 py-0.2 font-mono text-[8px] font-bold text-slate-600">
                ONLINE
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[8px] text-slate-500 font-bold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <span>DYNAMIC CARRIER FREQ</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={triggerPing}
          className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-lime px-3 py-1 text-[9px] font-black uppercase text-ink shadow-[2px_2px_0_#000] transition-transform active:scale-95 hover:-translate-y-0.5"
        >
          <Zap size={11} className="text-ink" />
          <span>Pulse Signal</span>
        </button>
      </div>

      {/* Main Radar Screen & Telemetry Grid */}
      <div className="relative z-10 my-4 grid gap-5 sm:grid-cols-[1fr_1.1fr] items-center">
        {/* Circular Phosphor Radar Screen */}
        <div className="relative mx-auto flex h-48 w-48 sm:h-52 sm:w-52 items-center justify-center rounded-full border-[3px] border-ink bg-[#070D1E] shadow-[0_0_24px_rgba(0,210,255,0.3)] overflow-hidden shrink-0">
          {/* Radar Grid Rings */}
          <div className="absolute inset-3 rounded-full border border-[#00D2FF]/30" />
          <div className="absolute inset-10 rounded-full border border-[#00D2FF]/40" />
          <div className="absolute inset-18 rounded-full border border-[#00D2FF]/50" />

          {/* Crosshairs */}
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#00D2FF]/30" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[#00D2FF]/30" />

          {/* Rotating Phosphor Sweep Line */}
          <div className="absolute inset-0 animate-radar-sweep pointer-events-none">
            <div
              className="absolute left-1/2 top-0 h-1/2 w-1/2 origin-bottom-left"
              style={{
                background: 'conic-gradient(from 180deg at 0% 100%, rgba(0, 210, 255, 0.45) 0deg, rgba(207, 255, 94, 0.25) 45deg, transparent 90deg)',
              }}
            />
            <div className="absolute left-1/2 top-0 h-1/2 w-[2px] bg-[#00D2FF] shadow-[0_0_10px_#00D2FF]" />
          </div>

          {/* Manual Ping Shockwaves */}
          {manualPings.map((id) => (
            <div
              key={id}
              className="animate-radar-ping absolute h-28 w-28 rounded-full border-2 border-lime pointer-events-none"
            />
          ))}

          {/* SDC CIT Center Beacon */}
          <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-cyan text-ink shadow-[2px_2px_0_#000]">
            <Radio size={15} strokeWidth={2.5} className="animate-pulse" />
          </div>

          {/* Developer Station Blips */}
          {RADAR_BLIPS.map((b, idx) => {
            const isSelected = selectedBlip === idx
            return (
              <button
                key={b.name}
                type="button"
                onClick={() => setSelectedBlip(idx)}
                className="absolute z-20 transition-transform hover:scale-150"
                style={{
                  left: `${b.x}%`,
                  top: `${b.y}%`,
                }}
                title={b.name}
              >
                <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                  <span
                    className={clsx(
                      'absolute inline-flex h-full w-full rounded-full opacity-75',
                      b.color,
                      isSelected ? 'animate-ping' : ''
                    )}
                  />
                  <span
                    className={clsx(
                      'relative inline-flex h-2.5 w-2.5 rounded-full border border-ink',
                      b.color,
                      isSelected ? 'ring-2 ring-white scale-125' : ''
                    )}
                  />
                </span>
              </button>
            )
          })}

          <PixelSpark cell="3px" color="#00D2FF" className="absolute top-4 left-6" />
        </div>

        {/* Telemetry Diagnostics Panel */}
        <div className="rounded-[22px] border-2 border-ink bg-white/95 p-4 shadow-[3px_3px_0_#000] backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="pixel text-[8px] text-slate-500 font-bold">ACTIVE STREAM</span>
            <span className="pixel text-[8px] rounded-full border border-ink bg-lime px-2 py-0.5 font-black text-ink shadow-[1px_1px_0_#000]">
              {currentBlip.badge}
            </span>
          </div>

          <h3 className="mt-2 font-display text-base font-black uppercase text-ink sm:text-lg">
            {currentBlip.name}
          </h3>
          <p className="font-mono text-[10px] font-bold text-peri">
            {currentBlip.tag}
          </p>
          <p className="mt-1 text-[11px] leading-snug text-slate-600 font-medium">
            {currentBlip.desc}
          </p>

          {/* Equalizer Visualizer */}
          <div className="mt-2.5 pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 font-bold mb-1.5">
              <span className="flex items-center gap-1">
                <Activity size={9} className="text-emerald-500" />
                <span>SIGNAL</span>
              </span>
              <span className="text-emerald-600 font-extrabold">99.4% OPTIMAL</span>
            </div>

            {/* Soundwave / Signal frequency bars */}
            <div className="flex items-end gap-1 h-4">
              {[40, 75, 55, 90, 65, 80, 100, 60, 85, 45, 95, 70, 50, 85, 60].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-cyan to-lime border-t border-ink/40 transition-all duration-300"
                  style={{
                    height: `${isTransmitting ? Math.min(100, h + 25) : h}%`,
                    animationDelay: `${i * 0.08}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Transmission Packet Counter */}
          <div className="mt-2.5 rounded-xl border border-ink bg-slate-50 px-2.5 py-1.5 flex items-center justify-between text-[9px] font-mono text-ink shadow-[2px_2px_0_#000]">
            <div className="flex items-center gap-1.5">
              <Wifi size={11} className={clsx(isTransmitting ? 'text-emerald-600 animate-bounce' : 'text-slate-600')} />
              <span className="font-bold">
                {packetBytes > 0
                  ? `ENCODING: ${packetBytes}B`
                  : 'READY FOR DISPATCH'}
              </span>
            </div>
            <span className="pixel text-[7px] bg-pink border border-ink text-ink font-bold px-1.5 py-0.5 rounded shadow-[1px_1px_0_#000]">
              AES-256
            </span>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="relative z-10 pt-2.5 border-t-2 border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[9px] text-slate-500 font-mono font-bold">
        <span className="flex items-center gap-1.5">
          <Compass size={11} className="shrink-0 text-slate-600" />
          <span>CIT // SDC CHAPTER</span>
        </span>
        <span className="pixel text-[8px] rounded-full border border-ink bg-lime px-2 py-0.5 text-ink font-black shadow-[1px_1px_0_#000]">
          SDC CIT • LIVE RADAR
        </span>
      </div>
    </div>
  )
}
