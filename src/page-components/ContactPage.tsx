"use client";
import { useState, FormEvent, useRef } from 'react'
import clsx from 'clsx'
import { Button } from '../components/ui/Button'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { SdcRadarStation } from '../components/ui/SdcRadarStation'
import { PixelSpark } from '../components/ui/PixelArt'
const sdcLogo = '/images/logo.png'
const SDC_OFFICIAL_EMAIL = 'sdcofficial@cit.edu.in'

const INTEREST_CHIPS = [
  '⚡ Speed Coding',
  '🛠️ Hackathons',
  '💻 Web / AI Dev',
  '🎨 Design System',
  '🤝 Partnership',
  '💬 General Query',
]

export function ContactPage() {
  const { ref, isVisible } = useScrollReveal()
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [interest, setInterest] = useState('')
  const [message, setMessage] = useState('')
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  // 3D Mouse Parallax for the Dispatch Form Box
  const formCardRef = useRef<HTMLDivElement>(null)
  const [formTilt, setFormTilt] = useState({ x: 0, y: 0 })

  const handleFormMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!formCardRef.current) return
    const rect = formCardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8 // -4deg to +4deg
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8
    setFormTilt({ x, y })
  }

  const handleFormMouseLeave = () => {
    setFormTilt({ x: 0, y: 0 })
  }

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(fieldName)
    setTimeout(() => setCopiedField(null), 2200)
  }

  const getEmailContent = () => {
    const subject = `SDC CIT Enquiry: ${interest ? `[${interest}] ` : ''}${name || 'Visitor'}`
    const body = `Hi SDC CIT Team,\n\nName: ${name}\nEmail: ${email}\nInterest: ${interest || 'General'}\n\nMessage:\n${message}\n\n---\nDispatched from SDC CIT Portal`
    return { subject, body }
  }

  const getMailtoUrl = () => {
    const { subject, body } = getEmailContent()
    return `mailto:${SDC_OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const getGmailUrl = () => {
    const { subject, body } = getEmailContent()
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${SDC_OFFICIAL_EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) return

    setFormSubmitted(true)
    const mailtoUrl = getMailtoUrl()
    try {
      window.location.href = mailtoUrl
    } catch {
      // Fallback handled by rendered success options
    }
  }

  // Calculate form completion progress percentage
  const filledFieldsCount = [Boolean(name), Boolean(email), Boolean(message)].filter(Boolean).length
  const progressPercent = Math.round((filledFieldsCount / 3) * 100)

  return (
    <div className="bg-cream">
      {/* Contact Hero Section */}
      <section className="border-b-2 border-ink bg-sky px-6 py-10 md:px-10 md:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="pixel text-[11px] text-ink md:text-xs">
              SDC CIT / DIRECT CHANNELS
            </span>
            <h1 className="mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-5xl md:text-6xl">
              Reach
              <br />
              The Cell<span className="text-pink">.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-snug text-ink md:text-lg">
              Have a project question, partnership proposal, hackathon inquiry, or want to drop by our lab? We’re always ready to connect.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="day-chip">
                <span className="pixel text-[10px]">OPEN MON – FRI</span>
              </span>
              <span className="rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-hard">
                CIT Avinashi Road
              </span>
            </div>
          </div>

          <div className="w-full flex items-center justify-center mt-6 lg:mt-0">
            <SdcRadarStation
              packetBytes={(name + email + message).length}
              isTransmitting={formSubmitted}
            />
          </div>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="px-6 py-12 md:px-10 md:py-20">
        <div
          ref={ref}
          className={clsx(
            'grid gap-10 lg:grid-cols-[1fr_1.25fr] reveal',
            isVisible && 'visible'
          )}
        >
          {/* Left Column: Direct info channels with neo-brutalist interactive effects */}
          <div className="space-y-5">
            <div className="section-head mb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-lime" />
                </span>
                <h2 className="h2">Get in touch</h2>
              </div>
              <span className="pixel text-[9px] text-inkSoft">4 DIRECT CHANNELS</span>
            </div>

            {/* CHANNEL 1: EMAIL */}
            <div className="group relative overflow-hidden rounded-[28px] border-[3px] border-ink bg-creamDeep p-5 sm:p-6 shadow-hard-soft transition-all duration-300 hover:-translate-y-1.5 hover:-translate-x-1 hover:shadow-hard">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-lime transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-[2px_2px_0_#000]">
                    <Mail size={22} className="text-ink" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="pixel text-[9px] text-inkSoft bg-cream px-2 py-0.5 rounded border border-ink">
                        CH-01 • OFFICIAL EMAIL
                      </span>
                      <span className="flex items-center gap-1 text-[9px] font-bold text-peri">
                        <span className="h-1.5 w-1.5 rounded-full bg-lime inline-block" />
                        REPLIES &lt; 24H
                      </span>
                    </div>

                    <a
                      href={`mailto:${SDC_OFFICIAL_EMAIL}`}
                      className="mt-1.5 block font-display text-lg sm:text-xl font-black uppercase text-ink hover:text-peri transition-colors break-all"
                    >
                      {SDC_OFFICIAL_EMAIL}
                    </a>
                    <p className="mt-1 text-xs text-inkSoft">
                      For official enquiries, sponsorships, and challenge proposals.
                    </p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${SDC_OFFICIAL_EMAIL}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-ink bg-white px-2.5 py-0.5 text-[10px] font-black uppercase text-ink shadow-[1px_1px_0_#000] hover:bg-pink transition-colors"
                      >
                        <span>Gmail Web</span>
                        <ExternalLink size={10} />
                      </a>
                      <a
                        href={`mailto:${SDC_OFFICIAL_EMAIL}`}
                        className="inline-flex items-center gap-1 rounded-full border border-ink bg-white px-2.5 py-0.5 text-[10px] font-black uppercase text-ink shadow-[1px_1px_0_#000] hover:bg-lime transition-colors"
                      >
                        <span>Mail App</span>
                      </a>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(SDC_OFFICIAL_EMAIL, 'email')}
                  className={clsx(
                    'shrink-0 flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 text-[10px] font-black uppercase transition-all shadow-[2px_2px_0_#000] active:scale-95',
                    copiedField === 'email'
                      ? 'bg-lime text-ink'
                      : 'bg-cream text-ink hover:bg-lime'
                  )}
                  title="Copy email to clipboard"
                  aria-label="Copy email to clipboard"
                >
                  {copiedField === 'email' ? <Check size={12} strokeWidth={3} /> : <Copy size={12} />}
                  <span>{copiedField === 'email' ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* CHANNEL 2: PHONE */}
            <div className="group relative overflow-hidden rounded-[28px] border-[3px] border-ink bg-creamDeep p-5 sm:p-6 shadow-hard-soft transition-all duration-300 hover:-translate-y-1.5 hover:-translate-x-1 hover:shadow-hard">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-pink transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 shadow-[2px_2px_0_#000]">
                    <Phone size={22} className="text-ink" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="pixel text-[9px] text-inkSoft bg-cream px-2 py-0.5 rounded border border-ink">
                        CH-02 • PHONE
                      </span>
                      <span className="flex items-center gap-1 text-[9px] font-bold text-pink">
                        <span className="h-1.5 w-1.5 rounded-full bg-pink inline-block animate-ping" />
                        DIRECT HOTLINE
                      </span>
                    </div>

                    <a
                      href="tel:+919148935974"
                      className="mt-1.5 block font-display text-lg sm:text-xl font-black uppercase text-ink hover:text-peri transition-colors"
                    >
                      +91 91489 35974
                    </a>
                    <p className="mt-1 text-xs text-inkSoft">
                      Executive team direct point of contact during working hours.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard('+919148935974', 'phone')}
                  className={clsx(
                    'shrink-0 flex items-center gap-1.5 rounded-full border-2 border-ink px-3 py-1 text-[10px] font-black uppercase transition-all shadow-[2px_2px_0_#000] active:scale-95',
                    copiedField === 'phone'
                      ? 'bg-pink text-ink'
                      : 'bg-cream text-ink hover:bg-pink'
                  )}
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={12} strokeWidth={3} /> : <Copy size={12} />}
                  <span>{copiedField === 'phone' ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* CHANNEL 3: HEADQUARTERS */}
            <div className="group relative overflow-hidden rounded-[28px] border-[3px] border-ink bg-creamDeep p-5 sm:p-6 shadow-hard-soft transition-all duration-300 hover:-translate-y-1.5 hover:-translate-x-1 hover:shadow-hard">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-sky transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-[2px_2px_0_#000]">
                    <MapPin size={22} className="text-ink" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="pixel text-[9px] text-inkSoft bg-cream px-2 py-0.5 rounded border border-ink">
                        CH-03 • CIT CAMPUS
                      </span>
                    </div>

                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Coimbatore+Institute+of+Technology"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 block text-sm font-bold text-ink hover:text-peri transition-colors leading-snug"
                    >
                      Coimbatore Institute of Technology, Avinashi Road, Civil Aerodrome Post, Coimbatore, Tamil Nadu 641014
                    </a>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Coimbatore+Institute+of+Technology"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 flex items-center gap-1 rounded-full border-2 border-ink bg-sky px-3 py-1 text-[10px] font-black uppercase text-ink shadow-[2px_2px_0_#000] transition-transform hover:scale-105"
                  title="Open in Google Maps"
                >
                  <span>Map</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* CHANNEL 4: ACTIVE HOURS */}
            <div className="group relative overflow-hidden rounded-[28px] border-[3px] border-ink bg-creamDeep p-5 sm:p-6 shadow-hard-soft transition-all duration-300 hover:-translate-y-1.5 hover:-translate-x-1 hover:shadow-hard">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-lime transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 shadow-[2px_2px_0_#000]">
                  <Clock size={22} className="text-ink" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="pixel text-[9px] text-inkSoft bg-cream px-2 py-0.5 rounded border border-ink">
                      CH-04 • SCHEDULE
                    </span>
                    <span className="flex items-center gap-1 text-[9px] font-bold text-limeDark">
                      <span className="h-1.5 w-1.5 rounded-full bg-limeDark inline-block" />
                      MON – FRI
                    </span>
                  </div>

                  <p className="mt-1.5 font-display text-base font-black uppercase text-ink">
                    Monday – Friday: 9:00 AM – 5:00 PM
                  </p>
                  <p className="mt-0.5 text-xs text-inkSoft">
                    Speed coding pairing &amp; hack nights run every Friday evening!
                  </p>
                </div>
              </div>
            </div>

            {/* CHANNEL 5: CAMPUS SOCIALS */}
            <div className="rounded-[28px] border-[3px] border-ink bg-peri p-5 sm:p-6 text-cream shadow-hard transition-transform hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-ink bg-white p-1 shadow-[1px_1px_0_#000]">
                    <img src={sdcLogo} alt="SDC" className="h-full w-full object-contain" />
                  </div>
                  <span className="pixel text-[9px] text-lime">CAMPUS CHANNELS // SDC CIT</span>
                </div>
                <PixelSpark cell="3px" color="#FF98F4" />
              </div>
              <p className="mt-1.5 text-xs text-[#E9E8FF]">
                Official Student Developers Cell verified handles:
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                <a href="https://www.linkedin.com/company/sdc-cit/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 text-xs font-black uppercase text-ink shadow-[2px_2px_0_#000] transition-transform hover:scale-105 cursor-pointer">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span>LinkedIn / SDC CIT</span>
                </a>
                <a href="https://www.instagram.com/sdc_cit?stkn=cGxmbmU5cXd2aG52" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-3.5 py-1.5 text-xs font-black uppercase text-ink shadow-[2px_2px_0_#000] transition-transform hover:scale-105 cursor-pointer">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>Instagram / @sdc_cit</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: "Drop a message" Interactive Dispatch Box with 3D Parallax & Terminal FX */}
          <div className="perspective-1200 w-full">
            <div
              ref={formCardRef}
              onMouseMove={handleFormMouseMove}
              onMouseLeave={handleFormMouseLeave}
              className={clsx(
                'relative overflow-hidden rounded-[36px] border-[3px] border-ink bg-cream p-6 sm:p-9 shadow-hard transition-all duration-300 ease-out',
                focusedField ? 'ring-4 ring-peri/30 shadow-[8px_8px_0_#000]' : ''
              )}
              style={{
                transform: `rotateX(${formTilt.y}deg) rotateY(${formTilt.x}deg)`,
              }}
            >
              {/* Top Terminal Bar with CRT dots and progress indicator */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full border border-ink bg-pink inline-block shadow-[1px_1px_0_#000]" />
                    <span className="h-3 w-3 rounded-full border border-ink bg-lime inline-block shadow-[1px_1px_0_#000]" />
                    <span className="h-3 w-3 rounded-full border border-ink bg-sky inline-block shadow-[1px_1px_0_#000]" />
                  </div>
                  <span className="pixel text-[9px] text-inkSoft ml-2">
                    SDC DISPATCH TERMINAL
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className="text-inkSoft font-bold">READY: {progressPercent}%</span>
                  <div className="h-2 w-16 rounded-full border border-ink bg-creamDeep overflow-hidden">
                    <div
                      className="h-full bg-lime transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Title & Badge */}
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <span className="pixel text-[10px] text-peri font-bold">
                    DIRECT WIRE
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-ink">
                    Drop a message<span className="text-pink">.</span>
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-lime text-ink shadow-[3px_3px_0_#000] animate-bounce-gentle">
                  <Send size={18} strokeWidth={2.5} />
                </div>
              </div>

              {formSubmitted ? (
                <div className="mt-6 rounded-[28px] border-2 border-ink bg-lime/20 p-5 sm:p-7 text-center animate-scale-in">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink bg-lime shadow-hard">
                    <CheckCircle2 size={32} className="text-ink" />
                  </div>

                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-ink bg-white px-3 py-1 font-mono text-[10px] font-bold text-ink shadow-[2px_2px_0_#000]">
                    <span className="h-2 w-2 rounded-full bg-lime animate-pulse" />
                    <span>TARGET: {SDC_OFFICIAL_EMAIL}</span>
                  </div>

                  <h4 className="mt-3 font-display text-2xl font-black uppercase text-ink">
                    Message Prepped for SDC!
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-inkSoft max-w-md mx-auto">
                    Thank you, <strong className="text-ink">{name}</strong>! We triggered your mail client. If it did not launch automatically, choose an option below to deliver directly to <strong className="text-ink">{SDC_OFFICIAL_EMAIL}</strong>:
                  </p>

                  {/* Mail Channel Options Grid */}
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-3 text-left">
                    {/* Option 1: Gmail Web */}
                    <a
                      href={getGmailUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-2xl border-2 border-ink bg-pink p-3.5 shadow-[3px_3px_0_#000] transition-all hover:-translate-y-1 hover:shadow-hard active:translate-y-0"
                    >
                      <div className="flex items-center justify-between">
                        <span className="pixel text-[9px] text-ink font-bold">OPTION 1</span>
                        <ExternalLink size={13} className="text-ink transition-transform group-hover:scale-110" />
                      </div>
                      <div className="mt-2">
                        <div className="font-display text-sm font-black uppercase text-ink flex items-center gap-1.5">
                          <Mail size={14} />
                          <span>Gmail Web</span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-ink/80 leading-tight">
                          Open pre-filled composer in Gmail browser tab.
                        </p>
                      </div>
                    </a>

                    {/* Option 2: Default System Mail Client */}
                    <a
                      href={getMailtoUrl()}
                      className="group flex flex-col justify-between rounded-2xl border-2 border-ink bg-lime p-3.5 shadow-[3px_3px_0_#000] transition-all hover:-translate-y-1 hover:shadow-hard active:translate-y-0"
                    >
                      <div className="flex items-center justify-between">
                        <span className="pixel text-[9px] text-ink font-bold">OPTION 2</span>
                        <Send size={13} className="text-ink transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <div className="mt-2">
                        <div className="font-display text-sm font-black uppercase text-ink flex items-center gap-1.5">
                          <ExternalLink size={14} />
                          <span>Default App</span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-ink/80 leading-tight">
                          Launch Outlook, Apple Mail, or system client.
                        </p>
                      </div>
                    </a>

                    {/* Option 3: Copy Prepped Text */}
                    <button
                      type="button"
                      onClick={() => copyToClipboard(getEmailContent().body, 'dispatch-text')}
                      className="group flex flex-col justify-between rounded-2xl border-2 border-ink bg-sky p-3.5 shadow-[3px_3px_0_#000] transition-all hover:-translate-y-1 hover:shadow-hard active:translate-y-0 text-left"
                    >
                      <div className="flex items-center justify-between">
                        <span className="pixel text-[9px] text-ink font-bold">OPTION 3</span>
                        {copiedField === 'dispatch-text' ? (
                          <Check size={13} strokeWidth={3} className="text-ink" />
                        ) : (
                          <Copy size={13} className="text-ink transition-transform group-hover:scale-110" />
                        )}
                      </div>
                      <div className="mt-2">
                        <div className="font-display text-sm font-black uppercase text-ink flex items-center gap-1.5">
                          {copiedField === 'dispatch-text' ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copiedField === 'dispatch-text' ? 'Copied!' : 'Copy Text'}</span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-ink/80 leading-tight">
                          Copy formatted message to paste anywhere.
                        </p>
                      </div>
                    </button>
                  </div>

                  {/* Message Summary Preview Box */}
                  <div className="mt-5 text-left rounded-2xl border-2 border-ink bg-cream p-3.5 font-mono text-xs shadow-[2px_2px_0_#000]">
                    <div className="flex items-center justify-between border-b border-ink/20 pb-2">
                      <span className="pixel text-[8px] text-inkSoft uppercase">PAYLOAD PREVIEW</span>
                      <span className="text-[10px] font-bold text-limeDark">TO: {SDC_OFFICIAL_EMAIL}</span>
                    </div>
                    <div className="mt-2 space-y-1 text-[11px] text-ink leading-relaxed">
                      <div><span className="font-bold text-inkSoft">From:</span> {name} &lt;{email}&gt;</div>
                      <div><span className="font-bold text-inkSoft">Subject:</span> {getEmailContent().subject}</div>
                      <div className="pt-1.5 text-inkSoft border-t border-ink/10 italic text-[10px] line-clamp-3">
                        &quot;{message}&quot;
                      </div>
                    </div>
                  </div>

                  {/* Reset / Edit Button */}
                  <div className="mt-5 flex items-center justify-center gap-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setFormSubmitted(false)}
                      className="border-2 border-ink bg-white font-extrabold uppercase hover:bg-cream"
                    >
                      ← Edit or Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {/* Field 1: Name */}
                  <div>
                    <label className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-ink mb-1.5">
                      <span>Your Name <span className="text-pink">*</span></span>
                      {name && <span className="pixel text-[8px] text-limeDark">✓ ENTERED</span>}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Maya Chen"
                      className={clsx(
                        'w-full rounded-[16px] border-2 border-ink bg-creamDeep px-4 py-3 text-sm font-medium text-ink placeholder:text-inkSoft/40 transition-all duration-200 outline-none',
                        focusedField === 'name'
                          ? 'bg-white shadow-[4px_4px_0_#000] -translate-y-0.5 border-peri'
                          : ''
                      )}
                    />
                  </div>

                  {/* Field 2: Email */}
                  <div>
                    <label className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-ink mb-1.5">
                      <span>Email Address <span className="text-pink">*</span></span>
                      {email && <span className="pixel text-[8px] text-limeDark">✓ ENTERED</span>}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. name@cit.edu.in"
                      className={clsx(
                        'w-full rounded-[16px] border-2 border-ink bg-creamDeep px-4 py-3 text-sm font-medium text-ink placeholder:text-inkSoft/40 transition-all duration-200 outline-none',
                        focusedField === 'email'
                          ? 'bg-white shadow-[4px_4px_0_#000] -translate-y-0.5 border-peri'
                          : ''
                      )}
                    />
                  </div>

                  {/* Field 3: Area of Interest with Quick-Pick Chips */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-ink mb-1.5">
                      Area of Interest
                    </label>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {INTEREST_CHIPS.map((chip) => {
                        const isSelected = interest.includes(chip.replace(/^[^\s]+\s/, ''))
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setInterest(chip.replace(/^[^\s]+\s/, ''))}
                            className={clsx(
                              'rounded-full border border-ink px-2.5 py-1 text-[10px] font-bold transition-all shadow-[1.5px_1.5px_0_#000] active:scale-95',
                              isSelected
                                ? 'bg-lime text-ink font-black scale-105 shadow-[2px_2px_0_#000]'
                                : 'bg-cream text-ink hover:bg-creamDeep'
                            )}
                          >
                            {chip}
                          </button>
                        )
                      })}
                    </div>
                    <input
                      type="text"
                      value={interest}
                      onFocus={() => setFocusedField('interest')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setInterest(e.target.value)}
                      placeholder="Or type custom topic (e.g. AI, Speed Coding, Hackathon)"
                      className={clsx(
                        'w-full rounded-[16px] border-2 border-ink bg-creamDeep px-4 py-3 text-sm font-medium text-ink placeholder:text-inkSoft/40 transition-all duration-200 outline-none',
                        focusedField === 'interest'
                          ? 'bg-white shadow-[4px_4px_0_#000] -translate-y-0.5 border-peri'
                          : ''
                      )}
                    />
                  </div>

                  {/* Field 4: Message */}
                  <div>
                    <label className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-ink mb-1.5">
                      <span>Your Message <span className="text-pink">*</span></span>
                      <span className="font-mono text-[10px] text-inkSoft">
                        {message.length} chars
                      </span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you'd like to collaborate on..."
                      className={clsx(
                        'w-full rounded-[16px] border-2 border-ink bg-creamDeep p-4 text-sm font-medium text-ink placeholder:text-inkSoft/40 transition-all duration-200 outline-none resize-none',
                        focusedField === 'message'
                          ? 'bg-white shadow-[4px_4px_0_#000] -translate-y-0.5 border-peri'
                          : ''
                      )}
                    />
                  </div>

                  {/* Live Packet Telemetry Info */}
                  <div className="flex items-center justify-between rounded-xl border border-ink/20 bg-creamDeep px-3 py-2 text-[10px] font-mono text-inkSoft">
                    <span className="flex items-center gap-1.5">
                      <Terminal size={12} className="text-peri" />
                      <span>TARGET: {SDC_OFFICIAL_EMAIL}</span>
                    </span>
                    <span className="pixel text-[8px] text-limeDark">
                      CIT PROTOCOL READY
                    </span>
                  </div>

                  {/* Submit Button & Direct Dispatch Link */}
                  <div className="pt-2 space-y-2">
                    <Button
                      variant="primary"
                      size="lg"
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 group shadow-hard active:translate-x-1 active:translate-y-1 active:shadow-none"
                    >
                      <Sparkles size={16} />
                      <span>Send Dispatch to {SDC_OFFICIAL_EMAIL}</span>
                      <Send size={15} className="transition-transform group-hover:translate-x-1" />
                    </Button>

                    <div className="flex items-center justify-between px-1 text-[11px] text-inkSoft font-medium">
                      <span>Preferred webmail?</span>
                      <a
                        href={getGmailUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-extrabold uppercase text-peri hover:underline cursor-pointer"
                        title="Open Gmail compose directly"
                      >
                        <Mail size={12} />
                        <span>Open via Gmail</span>
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
