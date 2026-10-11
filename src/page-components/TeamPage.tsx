"use client";
import { useState, useMemo } from 'react'
import clsx from 'clsx'
import { SDC_TEAM, TeamMember } from '../data/teamData'
import { PixelHeart, PixelSpark } from '../components/ui/PixelArt'
import { Button } from '../components/ui/Button'
import { MemberCubeModal } from '../components/ui/MemberCubeModal'
import { MemberLanyardCard } from '../components/ui/MemberLanyardCard'
import { LanyardSchedulerProvider, useActiveRow } from '../context/LanyardScheduler'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavigation } from '../context/NavigationContext'
const sdcLogo = '/images/logo.png'

// Division order: Faculty first, then Chief Architects, then Executive Directors, then follow existing order
const ORDERED_DIVISIONS = [
  'Staff Advisors',
  'Chief Architects',
  'Executive Directors',
  'Associate Directors',
  'Treasurers',
  'External Affairs Lead',
  'Heads of Technical Management',
  'Technical Consultants',
  'Head of Public Relations',
  'The Public Relations Team',
  'Head of Design',
  'Designers',
  'Head of Program Management',
  'The Program Managers',
] as const

const FILTER_CATEGORIES = [
  { id: 'All', label: 'All' },
  { id: 'Staff Advisors', label: 'Faculty', matches: ['Staff Advisors'] },
  { id: 'Chief Architects', label: 'Chief Architects', matches: ['Chief Architects'] },
  { id: 'Directors', label: 'Directors', matches: ['Executive Directors', 'Associate Directors'] },
  { id: 'Treasurer', label: 'Treasurer', matches: ['Treasurers'] },
  { id: 'Technical', label: 'Technical', matches: ['Heads of Technical Management', 'Technical Consultants'] },
  { id: 'Design', label: 'Design', matches: ['Head of Design', 'Designers'] },
  { id: 'Public Relations', label: 'Public Relations', matches: ['External Affairs Lead', 'Head of Public Relations', 'The Public Relations Team'] },
  { id: 'Program Managers', label: 'Program Managers', matches: ['Head of Program Management', 'The Program Managers'] },
]

function TeamCardGrid({
  members,
  onMemberClick,
}: {
  members: TeamMember[]
  onMemberClick: (m: TeamMember) => void
}) {
  const { setActiveRowTop } = useActiveRow()
  return (
    <div
      onMouseLeave={() => setActiveRowTop(null)}
      className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {members.map((member) => (
        <MemberLanyardCard
          key={member.id}
          member={member}
          onClick={() => onMemberClick(member)}
        />
      ))}
    </div>
  )
}

export function TeamPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeCubeMember, setActiveCubeMember] = useState<TeamMember | null>(null)
  const { ref, isVisible } = useScrollReveal()
  const { navigate } = useNavigation()

  // Flat array of all members in the requested order (Faculty -> Chief Architect -> Executive -> following order)
  const allOrderedMembers = useMemo(() => {
    const list: TeamMember[] = []
    ORDERED_DIVISIONS.forEach((divName) => {
      const members = SDC_TEAM.filter((m) => m.division === divName)
      list.push(...members)
    })
    return list
  }, [])

  // Grouped sections for filtered division tabs
  const groupedSections = useMemo(() => {
    if (selectedCategory === 'All') return []

    const activeFilter = FILTER_CATEGORIES.find((c) => c.id === selectedCategory)

    return ORDERED_DIVISIONS.map((divName) => {
      if (activeFilter && activeFilter.matches && !activeFilter.matches.includes(divName)) {
        return null
      }

      const members = SDC_TEAM.filter((m) => m.division === divName)
      if (members.length === 0) return null

      return {
        division: divName,
        members,
      }
    }).filter(Boolean) as Array<{ division: string; members: TeamMember[] }>
  }, [selectedCategory])

  const totalMembersShowing = useMemo(() => {
    if (selectedCategory === 'All') return allOrderedMembers.length
    return groupedSections.reduce((acc, s) => acc + s.members.length, 0)
  }, [selectedCategory, allOrderedMembers, groupedSections])

  return (
    <LanyardSchedulerProvider>
    <div className="bg-cream">
      {/* Team Hero Section - Calibrated web proportions */}
      <section className="bg-sky border-b-2 border-ink px-6 py-10 md:px-10 md:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="pixel text-[11px] text-ink md:text-xs">
              SDC CIT / 2025–2026 TEAM DIRECTORY
            </span>
            <h1 className="mt-4 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight sm:text-5xl md:text-6xl">
              The
              <br />
              Builders<span className="text-pink">.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-snug text-ink md:text-lg">
              Meet the minds and hands behind the code, hackathons, design systems, and workshops at Student Developers Cell.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="day-chip">
                <span className="pixel text-[10px]">{SDC_TEAM.length} MEMBERS</span>
              </span>
              <span className="rounded-full border-2 border-ink bg-lime px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink shadow-hard">
                Open Source &amp; Innovation
              </span>
            </div>
          </div>

          <div className="relative hidden items-center justify-center lg:flex">
            <div className="blob-indigo-art relative h-52 w-full max-w-xs border-[3px] border-ink shadow-hard card-hover">
              <PixelHeart
                cell="10px"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-float"
              />
              <div className="absolute right-5 top-5 h-8 w-8 rounded-full border-[3px] border-ink bg-pink animate-pulse-soft" />
              <div className="absolute bottom-5 left-5 h-7 w-7 rounded-full border-[3px] border-ink bg-cream animate-pulse-soft" />
              <PixelSpark cell="4px" color="#FFB5F8" className="absolute right-8 bottom-8 animate-pulse-soft" />
              <div className="absolute -left-5 -top-4 rotate-[-6deg] border-[3px] border-ink bg-lime px-3 py-1.5 shadow-hard">
                <span className="pixel text-[8px]">PEOPLE OF SDC</span>
              </div>
              <div className="absolute -right-4 -bottom-4 rotate-[6deg] flex items-center gap-2 rounded-xl border-2 border-ink bg-white p-2 shadow-hard transition-transform duration-300 hover:rotate-0 hover:scale-105">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ink bg-creamDeep p-0.5">
                  <img src={sdcLogo} alt="SDC" className="h-full w-full object-contain" />
                </div>
                <span className="pixel text-[8px] font-bold text-ink">CIT SDC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs Bar */}
      <section className="sticky top-[73px] z-20 border-b-2 border-ink bg-creamDeep/95 backdrop-blur px-6 py-3.5 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pixel mr-2 text-[10px] text-inkSoft">FILTER:</span>
            {FILTER_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={clsx(
                    'rounded-full border-2 border-ink px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider transition-all',
                    active
                      ? 'bg-lime text-ink shadow-[2px_2px_0_#000] -translate-y-0.5'
                      : 'bg-cream text-ink hover:bg-lime/30'
                  )}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="pixel text-[9px] text-peri font-bold">
              {totalMembersShowing} SHOWN • DRAG THE BADGE!
            </span>
          </div>
        </div>
      </section>

      {/* Member Cards Display - Proportional multi-column web grid */}
      <section className="px-6 py-10 md:px-10 md:py-14">
        <div ref={ref} className={clsx('reveal', isVisible && 'visible')}>
          {/* "All" view: show every member in one unified grid without split headers */}
          {selectedCategory === 'All' ? (
            <TeamCardGrid
              members={allOrderedMembers}
              onMemberClick={setActiveCubeMember}
            />
          ) : (
            /* Filtered view: group by matching divisions */
            <div>
              {groupedSections.map((section) => (
                <div key={section.division} className="mb-12 last:mb-0">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-2.5">
                    <div className="flex items-center gap-2.5">
                      <h2 className="font-display text-xl font-black uppercase tracking-tight text-ink md:text-2xl">
                        {section.division}
                      </h2>
                      <span className="pixel rounded-full border border-ink bg-lime px-2 py-0.5 text-[9px] font-bold text-ink">
                        {section.members.length} {section.members.length === 1 ? 'member' : 'members'}
                      </span>
                    </div>
                    <span className="pixel text-[8px] text-inkSoft hidden sm:inline">
                      SDC CIT DIRECTORY
                    </span>
                  </div>

                  <TeamCardGrid
                    members={section.members}
                    onMemberClick={setActiveCubeMember}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Join CTA Band */}
        <div className="mt-14 overflow-hidden rounded-[28px] border-[3px] border-ink bg-lime p-6 md:p-10 shadow-hard">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="pixel text-[9px] text-ink">CALL FOR BUILDERS</span>
              <h2 className="mt-1.5 font-display text-2xl font-black uppercase md:text-3xl text-ink">
                Want to build with us?
              </h2>
              <p className="mt-2 max-w-xl text-sm font-medium text-ink md:text-base">
                We recruit builders, designers, organizers, and curious makers every semester. Say hello or submit an enquiry!
              </p>
            </div>
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate('contact')}
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      {/* 3D Member Cube Modal (Appears ONLY after member is clicked) */}
      <MemberCubeModal
        member={activeCubeMember}
        onClose={() => setActiveCubeMember(null)}
      />
    </div>
    </LanyardSchedulerProvider>
  )
}

