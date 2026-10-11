"use client";
import clsx from 'clsx'
import { PixelHeart, PixelSpark } from '../components/ui/PixelArt'
import { Button } from '../components/ui/Button'
import { FAQ } from '../sections/FAQ'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavigation } from '../context/NavigationContext'
import { SdcLoopReactor } from '../components/ui/SdcLoopReactor'
import { CultureMentorshipSection } from '../components/ui/CultureMentorshipSection'
import { DomainMatrixExplorer } from '../components/ui/DomainMatrixExplorer'
const sdcLogo = '/images/logo.png'
import { Sparkles, Code2, Rocket, Users, Globe, Trophy, RotateCcw } from 'lucide-react'

export function AboutPage() {
  const { ref: loopRef, isVisible: loopVisible } = useScrollReveal()
  const { ref: cultureRef, isVisible: cultureVisible } = useScrollReveal()
  const { ref: domainRef, isVisible: domainVisible } = useScrollReveal()
  const { ref: speedRef, isVisible: speedVisible } = useScrollReveal()
  const { navigate } = useNavigation()

  return (
    <div className="bg-cream">
      {/* 1. Origin & Hero Section - as in refer.png with SDC Loop Reactor */}
      <section className="relative border-b-2 border-ink bg-white px-6 py-10 md:px-10 md:py-14 overflow-hidden">
        {/* Subtle engineering blueprint grid */}
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] [background-size:40px_40px]" />

        {/* Ambient soft glow ribbons */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-cyan/15 blur-3xl transform-gpu translate-z-0 will-change-transform" />
        <div className="pointer-events-none absolute top-1/2 -right-24 h-80 w-80 rounded-full bg-pink/15 blur-3xl transform-gpu translate-z-0 will-change-transform" />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.18fr_1fr]">
          {/* Left Column */}
          <div>
            {/* Kicker row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="pixel text-[9px] text-ink md:text-[10px]">
                SDC CIT / THE ORIGIN / FROM RESTLESSNESS TO SYSTEM
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-lime px-2 py-0.5 font-mono text-[10px] font-bold text-ink shadow-[2px_2px_0_#000]">
                <Sparkles size={11} /> 2025–26 BEST CLUB
              </span>
            </div>

            {/* Monumental Headline with Logo Ribbon Gradient */}
            <h1 className="mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-5xl md:text-6xl text-ink">
              From Restlessness
              <br />
              To{' '}
              <span className="bg-gradient-to-r from-[#00D2FF] via-[#7B2CBF] to-[#BA10C0] bg-clip-text text-transparent">
                A System.
              </span>
            </h1>

            {/* Exact Paragraph 1 & 2 */}
            <div className="mt-6 space-y-4 max-w-xl text-base leading-relaxed text-ink md:text-lg">
              <p className="font-semibold text-ink">
                We started as a handful of students who couldn&apos;t stop building things after class.
                That restlessness became a club. That club became a system.
              </p>
              <p className="text-inkSoft">
                The Student Developers Cell exists because we believe campus life should produce more
                than grades. It should produce engineers who&apos;ve already shipped, broken, and rebuilt
                real things before their first job interview.
              </p>
            </div>

            {/* Quick Status Chips */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="day-chip flex items-center gap-2">
                <img src={sdcLogo} alt="SDC" className="h-4 w-4 object-contain inline-block" />
                <span className="pixel text-[10px]">COIMBATORE INSTITUTE OF TECHNOLOGY</span>
              </span>
              <span className="rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-hard">
                Open Source &amp; Technology Builders
              </span>
              <span className="rounded-full border-2 border-ink bg-pink px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-hard">
                Hands-On Code Only
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="primary" size="md" onClick={() => navigate('events')}>
                Explore Sprints
              </Button>
              <Button variant="secondary" size="md" onClick={() => navigate('team')}>
                Meet The Builders
              </Button>
            </div>
          </div>

          {/* Right Column: SDC Loop Reactor */}
          <div className="w-full flex items-center justify-center mt-6 lg:mt-0 relative z-20">
            <SdcLoopReactor />
          </div>
        </div>
      </section>

      {/* 2. The Build Loop & Best Performing Club Under 2025-26 Section */}
      <section className="border-b-2 border-ink bg-cream px-6 py-12 md:px-10 md:py-16">
        <div
          ref={loopRef}
          className={clsx(
            'grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center reveal',
            loopVisible && 'visible'
          )}
        >
          {/* Left Column: The Method & The 4 Boxes */}
          <div>
            <div className="flex items-center gap-2">
              <span className="pixel text-[9px] text-ink md:text-[10px]">THE SDC METHOD</span>
              <span className="rounded-full bg-peri text-cream px-2 py-0.5 font-mono text-[9px] font-bold">
                THE LOOP
              </span>
            </div>
            <h2 className="text-2xl font-black uppercase text-ink md:text-3xl mt-2 tracking-tight">The Build Loop</h2>

            <p className="mt-3 text-sm font-semibold leading-relaxed text-ink md:text-base">
              Our method is simple — we call it the loop:
            </p>

            {/* The 4 Boxes */}
            <div className="mt-5 space-y-2.5">
              {/* Box 1 */}
              <div className="flex items-start gap-3.5 rounded-2xl border-2 border-ink bg-white p-3.5 card-hover shadow-sm transition-all">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-lime shadow-[2px_2px_0_#000]">
                  <Code2 size={17} className="text-ink" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-black uppercase text-ink">
                    1. Learn something focused.
                  </h4>
                  <p className="text-xs text-inkSoft mt-0.5 leading-relaxed">
                    Zero-fluff technology fundamentals. No 40-slide theoretical lectures — target the exact concepts needed to build.
                  </p>
                </div>
              </div>

              {/* Box 2 */}
              <div className="flex items-start gap-3.5 rounded-2xl border-2 border-ink bg-white p-3.5 card-hover shadow-sm transition-all">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-pink shadow-[2px_2px_0_#000]">
                  <Rocket size={17} className="text-ink" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-black uppercase text-ink">
                    2. Build something with it immediately.
                  </h4>
                  <p className="text-xs text-inkSoft mt-0.5 leading-relaxed">
                    Hands on keyboards from minute one. Every single sprint ends with a functioning, deployable codebase.
                  </p>
                </div>
              </div>

              {/* Box 3 */}
              <div className="flex items-start gap-3.5 rounded-2xl border-2 border-ink bg-white p-3.5 card-hover shadow-sm transition-all">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-sky shadow-[2px_2px_0_#000]">
                  <Users size={17} className="text-ink" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-black uppercase text-ink">
                    3. Review it with your peers.
                  </h4>
                  <p className="text-xs text-inkSoft mt-0.5 leading-relaxed">
                    Honest pull request reviews, benchmark tests, and architectural critiques without gatekeeping.
                  </p>
                </div>
              </div>

              {/* Box 4 */}
              <div className="flex items-start gap-3.5 rounded-2xl border-2 border-ink bg-white p-3.5 card-hover shadow-sm transition-all">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-peri text-cream shadow-[2px_2px_0_#000]">
                  <Globe size={17} />
                </div>
                <div>
                  <h4 className="font-display text-sm font-black uppercase text-ink">
                    4. Showcase the result publicly.
                  </h4>
                  <p className="text-xs text-inkSoft mt-0.5 leading-relaxed">
                    Live URLs, public demo showcases, documentation, and visible proof of work before your first job interview.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-ink bg-lime/30 px-3.5 py-2.5 font-mono text-[11px] font-bold text-ink flex items-center gap-2 shadow-xs">
              <RotateCcw size={13} className="animate-spin text-ink shrink-0" style={{ animationDuration: '8s' }} />
              <span>Then start again. Every session, sprint, and workshop follows this rhythm.</span>
            </div>
          </div>

          {/* Right Column: Best Performing Club under 2025-26 Award Card */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-peri p-6 text-cream shadow-hard card-hover">
            <PixelSpark cell="3px" color="#CFFF5E" className="absolute top-4 right-5 animate-pulse-soft opacity-70 pointer-events-none" />

            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-lime text-ink shadow-[2px_2px_0_#000]">
                <Trophy size={20} />
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-white p-1 shadow-[2px_2px_0_#000]">
                <img src={sdcLogo} alt="SDC CIT Official Seal" className="h-full w-full object-contain" />
              </div>
            </div>

            <span className="pixel mt-4 block text-[9px] text-[#AEADFF]">
              AWARD CIT 2025–2026
            </span>
            <h3 className="mt-1.5 font-display text-xl font-black uppercase tracking-tight md:text-2xl text-cream">
              Best Performing Club
            </h3>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#AEADFF] font-bold">
              Under Technical and Management Knowledge
            </p>

            <p className="mt-3 text-xs leading-relaxed text-[#E9E8FF] md:text-sm">
              In 2025–26, SDC was recognized as the <strong>Best Performing Club under Technical and Management Knowledge</strong> — a collective win built by every member who wrote a line of code, organized a session, or mentored a junior through their first pull request.
            </p>

            {/* 3 Collective Mini-Chips */}
            <div className="mt-4 space-y-1.5 border-t border-[#AEADFF]/30 pt-3 font-mono text-[11px] text-[#E9E8FF]">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime inline-block shrink-0" />
                <span>Wrote a line of code — 15+ shipped open source projects</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-pink inline-block shrink-0" />
                <span>Organized a session — weekly hands-on speed coding sprints</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sky inline-block shrink-0" />
                <span>Mentored a junior through their first pull request</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#AEADFF]/30 pt-3">
              <span className="pixel text-[8px] text-[#AEADFF]">SDC CIT CHAPTER</span>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('team')}
                className="text-xs px-3 py-1"
              >
                Meet the Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Culture: Relentless Building */}
      <section className="border-b-2 border-ink bg-creamDeep px-6 py-12 md:px-10 md:py-16">
        <div
          ref={cultureRef}
          className={clsx('space-y-6 reveal', cultureVisible && 'visible')}
        >
          <div className="max-w-2xl">
            <span className="pixel text-[9px] text-ink md:text-[10px]">THE CULTURE</span>
            <h2 className="text-2xl font-black uppercase text-ink md:text-3xl mt-2 tracking-tight">No Passive Audience. If You Show Up, You Ship.</h2>

            <p className="mt-3 text-sm leading-relaxed text-ink md:text-[15px] font-medium">
              Every session, sprint, and workshop follows this rhythm. There is no passive audience here.
              If you show up, you ship. If you&apos;re stuck, someone who was stuck last week helps you
              through. That&apos;s the culture — relentless building, honest feedback, visible growth.
            </p>
          </div>

          {/* Culture Pillars & Mentorship Debugger */}
          <CultureMentorshipSection />
        </div>
      </section>

      {/* 4. Domains & The Habit */}
      <section className="border-b-2 border-ink bg-cream px-6 py-12 md:px-10 md:py-16">
        <div
          ref={domainRef}
          className={clsx('space-y-6 reveal', domainVisible && 'visible')}
        >
          <div className="max-w-2xl">
            <span className="pixel text-[9px] text-ink md:text-[10px]">DOMAINS &amp; DISCIPLINE</span>
            <h2 className="text-2xl font-black uppercase text-ink md:text-3xl mt-2 tracking-tight">Curiosity, Code &amp; Follow-Through</h2>

            <p className="mt-3 text-sm leading-relaxed text-ink md:text-[15px] font-medium">
              We work across AI systems, full-stack web engineering, cloud architectures, intelligent developer tooling, and
              cutting-edge technology development. The domain doesn&apos;t matter as much
              as the habit: pick a problem, solve it with code, show your work.
            </p>
          </div>

          {/* Domain Matrix Explorer with React & Node Highlights */}
          <DomainMatrixExplorer />
        </div>
      </section>

      {/* 5. Speed Coding Explainer */}
      <section className="border-b-2 border-ink bg-creamDeep px-6 py-12 md:px-10 md:py-16">
        <div
          ref={speedRef}
          className={clsx(
            'grid gap-10 lg:grid-cols-[1.25fr_1fr] reveal',
            speedVisible && 'visible'
          )}
        >
          <div>
            <span className="pixel text-[9px] text-ink md:text-[10px]">THE FORMAT</span>
            <h2 className="text-2xl font-black uppercase text-ink md:text-3xl mt-2 tracking-tight">What Is Speed Coding?</h2>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-ink md:text-[15px]">
              <p>
                Speed coding is the fastest way to find a teammate in an era of time pressures. The event brings 10 to 20 pairs of makers indoors together every Friday evening.
              </p>
              <p>
                The participants are divided into partners A and B by lot. Communication between partners lasts{' '}
                <span className="bg-lime px-1 font-extrabold text-ink">9 minutes</span>.
              </p>
              <p className="pixel-vt rounded-xl border-2 border-ink bg-peri p-4 text-lg text-lime shadow-hard md:text-xl">
                &gt; partners.split(&quot;A&quot;, &quot;B&quot;)<br />
                &gt; await board(9 * 60 * 1000)<br />
                &gt; match.build()_ ✓
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary" size="md" onClick={() => navigate('events')} className="text-xs px-4 py-2">
                View Upcoming Events
              </Button>
              <Button variant="secondary" size="md" onClick={() => navigate('contact')} className="text-xs px-4 py-2">
                Reach Out
              </Button>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="blob-indigo-art relative aspect-square w-full max-w-[280px] border-[2px] border-ink shadow-hard card-hover">
              <PixelHeart cell="10px" className="absolute left-1/2 top-12 -translate-x-1/2 animate-float" />
              <div style={{ animationDelay: '1s' }} className="absolute bottom-12 left-8">
                <PixelHeart cell="6px" on="#FFB5F8" off="#4542DC" className="animate-float" />
              </div>
              <div className="absolute right-6 top-6 h-8 w-8 rounded-full border-2 border-ink bg-pink animate-pulse-soft" />
              <div
                className="absolute bottom-6 right-10 h-6 w-6 rounded-full border-2 border-ink bg-cream animate-pulse-soft"
                style={{ animationDelay: '0.8s' }}
              />
              <div style={{ animationDelay: '1.5s' }} className="absolute right-5 bottom-5">
                <PixelSpark cell="4px" color="#000000" className="animate-pulse-soft" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive FAQ */}
      <FAQ />
    </div>
  )
}
