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
    <div className="relative flex w-full flex-col justify-between rounded-[32px] border-[3px] border-ink bg-[#00192B] p-5 sm:p-6 text-cream shadow-hard select-none overflow-hidden">
      {/* CRT Scanline */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-10">
        <div className="animate-scanline h-20 w-full bg-gradient-to-b from-transparent via-sky to-transparent" />
      </div>

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-white/20 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/40 bg-white/10 p-0.5">
            <img src={sdcLogo} alt="SDC" className="h-full w-full object-contain" />
          </div>
          <span className="pixel text-[9px] text-sky">
            SDC RADAR // TRANSCEIVER v4.2
          </span>
        </div>

        <button
          type="button"
          onClick={triggerPing}
          className="flex items-center gap-1 rounded-full border-2 border-ink bg-lime px-2.5 py-0.5 text-[9px] font-black uppercase text-ink shadow-[2px_2px_0_#000] transition-transform active:scale-95 hover:-translate-y-0.5"
        >
          <Zap size={11} />
          <span>Pulse Signal</span>
        </button>
      </div>

      {/* Main Radar Screen & Telemetry Grid */}
      <div className="my-4 grid gap-5 sm:grid-cols-[1fr_1.1fr] items-center">
        {/* Circular Phosphor Radar Screen */}
        <div className="relative mx-auto flex h-48 w-48 sm:h-52 sm:w-52 items-center justify-center rounded-full border-[3px] border-ink bg-[#002844] shadow-[0_0_20px_rgba(171,218,252,0.25)] overflow-hidden shrink-0">
          {/* Radar Grid Rings */}
          <div className="absolute inset-3 rounded-full border border-sky/30" />
          <div className="absolute inset-10 rounded-full border border-sky/40" />
          <div className="absolute inset-18 rounded-full border border-sky/50" />

          {/* Crosshairs */}
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-sky/30" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-sky/30" />

          {/* Rotating Phosphor Sweep Line */}
          <div className="absolute inset-0 animate-radar-sweep pointer-events-none">
            <div
              className="absolute left-1/2 top-0 h-1/2 w-1/2 origin-bottom-left"
              style={{
                background: 'conic-gradient(from 180deg at 0% 100%, rgba(171, 218, 252, 0.4) 0deg, rgba(207, 255, 94, 0.2) 45deg, transparent 90deg)',
              }}
            />
            <div className="absolute left-1/2 top-0 h-1/2 w-[2px] bg-sky shadow-[0_0_8px_#ABDAFC]" />
          </div>

          {/* Manual Ping Shockwaves */}
          {manualPings.map((id) => (
            <div
              key={id}
              className="animate-radar-ping absolute h-28 w-28 rounded-full border-2 border-lime pointer-events-none"
            />
          ))}

          {/* SDC CIT Center Beacon */}
          <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-sky text-ink shadow-[2px_2px_0_#000]">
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

          <PixelSpark cell="3px" color="#ABDAFC" className="absolute top-4 left-6" />
        </div>

        {/* Telemetry Diagnostics Panel */}
        <div className="rounded-[20px] border-2 border-white/20 bg-ink/75 p-4 shadow-hard backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="pixel text-[8px] text-sky">ACTIVE STREAM</span>
            <span className="pixel text-[8px] text-lime font-bold">{currentBlip.badge}</span>
          </div>

          <h3 className="mt-1 font-display text-base font-black uppercase text-cream sm:text-lg">
            {currentBlip.name}
          </h3>
          <p className="font-mono text-[10px] text-sky">
            {currentBlip.tag}
          </p>
          <p className="mt-1 text-[11px] leading-snug text-cream/75">
            {currentBlip.desc}
          </p>

          {/* Equalizer Visualizer */}
          <div className="mt-2.5 pt-2 border-t border-white/20">
            <div className="flex items-center justify-between text-[8px] font-mono text-cream/70 mb-1.5">
              <span className="flex items-center gap-1">
                <Activity size={9} className="text-lime" />
                <span>SIGNAL</span>
              </span>
              <span className="text-lime font-bold">99.4% OPTIMAL</span>
            </div>

            {/* Soundwave / Signal frequency bars */}
            <div className="flex items-end gap-1 h-4">
              {[40, 75, 55, 90, 65, 80, 100, 60, 85, 45, 95, 70, 50, 85, 60].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-sky to-lime transition-all duration-300"
                  style={{
                    height: `${isTransmitting ? Math.min(100, h + 25) : h}%`,
                    animationDelay: `${i * 0.08}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Transmission Packet Counter */}
          <div className="mt-2.5 rounded-lg border border-white/20 bg-[#001322] px-2.5 py-1.5 flex items-center justify-between text-[9px] font-mono">
            <div className="flex items-center gap-1.5">
              <Wifi size={11} className={clsx(isTransmitting ? 'text-lime animate-bounce' : 'text-sky')} />
              <span>
                {packetBytes > 0
                  ? `ENCODING: ${packetBytes}B`
                  : 'READY FOR DISPATCH'}
              </span>
            </div>
            <span className="pixel text-[7px] text-pink">AES-256</span>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-2.5 border-t border-white/20 flex flex-wrap items-center justify-between gap-2 text-[9px] text-sky/80 font-mono">
        <span className="flex items-center gap-1.5">
          <Compass size={11} className="shrink-0" />
          <span>CIT // SDC CHAPTER</span>
        </span>
        <span className="pixel text-lime text-[8px]">
          SDC CIT • LIVE RADAR
        </span>
      </div>
    </div>
  )
}
