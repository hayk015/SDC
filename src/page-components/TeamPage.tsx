"use client";
import { useMemo, useState } from 'react';
import { ArrowUpRight, Users } from 'lucide-react';
import clsx from 'clsx';
import { SDC_TEAM, type TeamMember, getMemberAvatar } from '../data/teamData';
import { Button } from '../components/ui/Button';
import { MemberLanyardModal } from '../components/ui/MemberLanyardModal';
import { filterInstagramLinkedIn } from '../components/ui/lanyardCardUtils';
import { useNavigation } from '../context/NavigationContext';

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
] as const;

const FILTER_CATEGORIES = [
  { id: 'All', label: 'All' },
  { id: 'Staff Advisors', label: 'Faculty', matches: ['Staff Advisors'] },
  {
    id: 'Chief Architects',
    label: 'Chief Architects',
    matches: ['Chief Architects'],
  },
  {
    id: 'Directors',
    label: 'Directors',
    matches: ['Executive Directors', 'Associate Directors'],
  },
  { id: 'Treasurer', label: 'Treasurer', matches: ['Treasurers'] },
  {
    id: 'Technical',
    label: 'Technical',
    matches: ['Heads of Technical Management', 'Technical Consultants'],
  },
  {
    id: 'Design',
    label: 'Design',
    matches: ['Head of Design', 'Designers'],
  },
  {
    id: 'Public Relations',
    label: 'Public Relations',
    matches: [
      'External Affairs Lead',
      'Head of Public Relations',
      'The Public Relations Team',
    ],
  },
  {
    id: 'Program Managers',
    label: 'Program Managers',
    matches: ['Head of Program Management', 'The Program Managers'],
  },
];

function NormalTeamCard({
  member,
  index,
  onClick,
}: {
  member: TeamMember;
  index: number;
  onClick: () => void;
}) {
  const avatarSrc = getMemberAvatar(member.slug, member.avatar);
  const socialLinks = filterInstagramLinkedIn(member.socials);

  return (
    <article
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className={clsx(
        'group relative h-[380px] cursor-pointer overflow-hidden rounded-[24px] bg-ink shadow-card transition-all duration-500 ease-kringle hover:-translate-y-1.5',
        index % 2 === 0 ? 'hover:rotate-[1.2deg]' : 'hover:rotate-[-1.2deg]'
      )}
    >
      {avatarSrc ? (
        <img
          src={avatarSrc}
          alt={member.name}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-kringle group-hover:scale-105"
          loading="lazy"
        />
      ) : (
        <div className="logo-gradient-bg flex h-full w-full items-center justify-center font-display text-4xl font-bold text-white">
          {member.name.slice(0, 2).toUpperCase()}
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent" />

      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
        <span className="truncate rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
          {member.division}
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight size={14} />
        </span>
      </div>

      <div className="absolute bottom-5 left-5 right-5 text-white">
        <h3 className="font-display text-xl font-semibold leading-tight text-white">
          {member.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-logoSky">{member.role}</p>
        <p className="mt-0.5 font-mono text-[10px] text-white/65">
          {member.program}
        </p>

        {socialLinks.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {socialLinks.map((s) => {
              const isLinkedIn = s.label.toLowerCase().includes('linkedin');
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${member.name} ${s.label}`}
                  className={clsx(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md transition-colors',
                    isLinkedIn
                      ? 'bg-white/20 text-white hover:bg-logoIndigo'
                      : 'bg-white/20 text-white hover:bg-logoMagenta'
                  )}
                >
                  {isLinkedIn ? (
                    <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  ) : (
                    <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  )}
                  <span>{s.label}</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

export function TeamPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLanyardMember, setActiveLanyardMember] =
    useState<TeamMember | null>(null);
  const { navigate } = useNavigation();

  const allOrderedMembers = useMemo(() => {
    const list: TeamMember[] = [];
    ORDERED_DIVISIONS.forEach((divName) => {
      const members = SDC_TEAM.filter((m) => m.division === divName);
      list.push(...members);
    });
    return list;
  }, []);

  const groupedSections = useMemo(() => {
    if (selectedCategory === 'All') return [];
    const activeFilter = FILTER_CATEGORIES.find((c) => c.id === selectedCategory);
    return ORDERED_DIVISIONS.map((divName) => {
      if (
        activeFilter &&
        activeFilter.matches &&
        !activeFilter.matches.includes(divName)
      ) {
        return null;
      }
      const members = SDC_TEAM.filter((m) => m.division === divName);
      if (members.length === 0) return null;
      return { division: divName, members };
    }).filter(Boolean) as Array<{ division: string; members: TeamMember[] }>;
  }, [selectedCategory]);

  const totalMembersShowing =
    selectedCategory === 'All'
      ? allOrderedMembers.length
      : groupedSections.reduce((acc, s) => acc + s.members.length, 0);

  return (
    <div className="bg-canvas text-ink">
      {/* 1. Header */}
      <section className="bg-canvas pt-28 pb-10 lg:pt-36 lg:pb-14">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-inkSoft">
                ( SDC CIT · 2025–2026 Team Directory )
              </span>
              <h1 className="kringle-h1 mt-4 text-ink">
                The Builders{' '}
                <span className="font-normal text-ink/35">
                  ({SDC_TEAM.length})
                </span>
              </h1>
              <p className="kringle-lead mt-4 max-w-2xl text-inkSoft">
                Meet the faculty advisors, architects, engineers, and designers behind SDC CIT. Click any card to inspect their interactive 3D ID lanyard.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-white px-4 py-2 font-mono text-xs text-ink shadow-hard-soft">
              <Users size={14} className="text-logoMagenta" />
              <span>{totalMembersShowing} Shown</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Pill Filters */}
      <section className="sticky top-[74px] sm:top-[84px] z-20 border-y border-ink/12 bg-canvas/90 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-2 px-5 sm:px-8">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-inkSoft">
            Filter:
          </span>
          {FILTER_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={clsx(
                  'rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300',
                  active
                    ? 'bg-ink text-white shadow-card'
                    : 'bg-white/80 text-inkSoft hover:bg-white hover:text-ink'
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Normal Portrait Grid (Click Opens 3D Lanyard Modal) */}
      <section className="bg-canvas py-14 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          {selectedCategory === 'All' ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {allOrderedMembers.map((member, idx) => (
                <NormalTeamCard
                  key={member.id}
                  member={member}
                  index={idx}
                  onClick={() => setActiveLanyardMember(member)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-14">
              {groupedSections.map((section) => (
                <div key={section.division}>
                  <div className="mb-6 flex items-center justify-between border-b border-ink/12 pb-3">
                    <h2 className="kringle-h3 text-ink">{section.division}</h2>
                    <span className="rounded-full bg-logoLavender px-3 py-1 font-mono text-xs font-semibold text-ink">
                      {section.members.length}{' '}
                      {section.members.length === 1 ? 'member' : 'members'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {section.members.map((member, idx) => (
                      <NormalTeamCard
                        key={member.id}
                        member={member}
                        index={idx}
                        onClick={() => setActiveLanyardMember(member)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Call for Builders CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-logoLavender p-8 sm:p-12 md:flex-row md:items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-logoPurpleDark">
                ( Call for Builders )
              </span>
              <h2 className="kringle-h3 mt-2 text-ink">
                Want to build with us next semester?
              </h2>
              <p className="kringle-body mt-2 max-w-xl text-ink/80">
                We recruit engineers, designers, organizers, and curious first-year makers every term.
              </p>
            </div>
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate('contact')}
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={15} className="ml-1.5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Click-Triggered 3D Lanyard Modal */}
      <MemberLanyardModal
        member={activeLanyardMember}
        onClose={() => setActiveLanyardMember(null)}
      />
    </div>
  );
}
